const reviewService = require('../services/reviewService');

exports.createReview = async (req, res) => {
  try {
    const result = await reviewService.createReview(req.body);
    res.json({ message: '리뷰 생성 완료', data: result });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};