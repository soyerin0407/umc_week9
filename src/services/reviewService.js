const storeRepo = require('../repositories/storeRepository');
const reviewRepo = require('../repositories/reviewRepository');

exports.createReview = async ({ storeId, content }) => {

  // 1. 가게 존재 확인
  const store = await storeRepo.findById(storeId);
  if (!store) {
    throw new Error('가게 없음');
  }

  // 2. 리뷰 생성
  return await reviewRepo.createReview({
    content,
    storeId,
  });
};