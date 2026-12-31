const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const {listingSchema,reviewSchema} = require("../schema.js");
const Reviews = require("../models/review.js");
const Listing = require("../models/listing.js"); 
const {validateReview,isLoggedIn,isReviewAuthore} = require("../authMiddleware.js");

const reviewController = require("../controllers/review.js");

//Reviews
// Post Route
router.post("/", isLoggedIn,validateReview,wrapAsync(reviewController.createReview));

// Delte Review Route
router.delete("/:reviewId",isLoggedIn,isReviewAuthore,wrapAsync(reviewController.destroyReview));

module.exports = router;