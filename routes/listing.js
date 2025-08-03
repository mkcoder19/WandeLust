const express = require('express');
const router = express.Router({mergeParams : true});
const wrapAsync = require('../utils/wrapAsync');
const Listing = require('../models/listing');
const {isLoggedin , isOwner , validateListing} = require('../middleware');
const listingController = require('../controllers/listings');
const multer = require('multer');
const {storage} = require("../cloudConfig");
const upload = multer({storage});

router
    .route('/')
    .get(wrapAsync(listingController.index))
    .post( isLoggedin , upload.single('listing[image]') ,  validateListing , wrapAsync(listingController.create));
//New Route
router.get('/new' , isLoggedin , listingController.renderNewForm);

//Show Route
router.get('/:id' ,wrapAsync(listingController.show));

//Edit route
router.get('/:id/edit' ,isLoggedin , isOwner , wrapAsync(listingController.edit));

router
    .route('/:id')
    .put( isLoggedin ,isOwner ,  upload.single('listing[image]') , validateListing , wrapAsync(listingController.update))
    .delete( isLoggedin , isOwner , wrapAsync(listingController.delete));

module.exports = router;
