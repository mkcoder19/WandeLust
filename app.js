if(process.env.NODE_ENV != 'production'){
    require('dotenv').config();
}
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const port = 8080;
const DBurl = process.env.ATLASDB_URL;
const path = require('path');
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');
const ExpressError = require('./utils/ExpressError');
const sessions = require('express-session');
const MongoStore = require('connect-mongo');
const flash = require('connect-flash');
const passport = require('passport');
const LocalStrategy = require('passport-local');
const User = require('./models/user');
const listingRouter = require('./routes/listing');
const reviewRouter = require('./routes/review');
const userRouter = require('./routes/user');

app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname , "views"));
app.use(express.urlencoded({extended : true}));
app.use(methodOverride("_method"));
app.engine("ejs" , ejsMate);
app.use(express.static(path.join(__dirname , "/public")));

main().then(()=>{
    console.log("Connection Established to DB");
}).catch(err =>{
    console.log("Some error in database");
})

async function main() {
  await mongoose.connect(DBurl);
}

const store = MongoStore.create({
    mongoUrl: DBurl,
    crypto : {
        secret : process.env.SECRET,
    },
    touchAfter : 24 * 21600,
})

store.on("error" , ()=>{
    console.log("Error in Mongo session store" , err);
})

const sessionOptions = {
    store,
    secret : "mysupersecretstring",
    resave : false,
    saveUninitialized : true,
    cookie : {
        expires : Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge : 7 * 24 *  60 * 60 * 1000,
    }
}



app.use(sessions(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req , res , next)=>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
})

app.use('/listings' , listingRouter);
app.use('/listings/:id/reviews' , reviewRouter);
app.use('/' , userRouter);


//For Invalid Route
app.all('*' , (req , res , next)=>{
    next(new ExpressError(404 , "Page Not Found !") );
})

//Error Handling Middleware
app.use((err , req , res , next)=>{
    let {status = 500 , message = "Something went wrong!" } = err;
    res.render("error.ejs" , {message});
});    

app.listen(port , ()=>{
    console.log("App is listening");
})
