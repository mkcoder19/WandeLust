const express = require('express');
const router = express.Router({mergeParams : true});
const wrapAsync = require('../utils/wrapAsync');
const Review = require('../models/review');
const Listing = require('../models/listing');
const {validateReview , isLoggedin , isReviewAuthor} = require('../middleware');
const reviewController = require('../controllers/review');

//Review ROute
router.post('/' ,isLoggedin , validateReview ,wrapAsync(reviewController.createReview));

//Review Deleting Route
router.delete('/:reviewId' , isLoggedin , isReviewAuthor , wrapAsync(reviewController.destroyReview));

module.exports = router;

