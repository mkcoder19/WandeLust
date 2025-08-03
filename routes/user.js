const express = require('express');
const router = express.Router();
const User = require('../models/user');
const wrapAsync = require('../utils/wrapAsync');
const passport = require('passport');
const { saveRedirectUrl } = require('../middleware');
const userController = require('../controllers/users');

router
    .route('/signup')
    //Rendering Signup Form
    .get( userController.renderSignupForm)
    //Signup User
    .post( wrapAsync(userController.signup));

router
    .route('/login')
    //Rendering Login Form
    .get( userController.renderLoginForm)
    //Login User
    .post(saveRedirectUrl , passport.authenticate("local" , {failureRedirect : '/login' , failureFlash : true}), userController.login); 

//Logout User
router.get('/logout' , userController.logout);

module.exports = router;