
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const Review = require('./review');

const listingSchema = new Schema({
  title : {
    type : String,
  },
  description : {
    type : String,
  },
  image  : {
    url : String,
    filename : String,
  },
  price : {
    type : Number,
  },
  location : {
    type : String,
  },
  country : {
    type : String,
  },
  reviews : [{
    type : Schema.Types.ObjectId,
    ref : "Review",
  }],
  owner : {
    type : Schema.Types.ObjectId,
    ref : "User",
  }
});

const Listing = mongoose.model('Listing' , listingSchema);
module.exports = Listing;