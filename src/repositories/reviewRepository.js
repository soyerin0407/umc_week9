const Review = require('../models/review');

exports.createReview = (data) => {
  return Review.create(data);
};