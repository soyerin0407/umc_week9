const missionRepo = require('../repositories/missionRepository');
const userMissionRepo = require('../repositories/userMissionRepository');

exports.challengeMission = async (userId, missionId) => {

  // 1. 미션 존재 확인
  const mission = await missionRepo.findById(missionId);
  if (!mission) {
    throw new Error('미션 없음');
  }

  // 2. 이미 도전 중인지 확인
  const exists = await userMissionRepo.exists(userId, missionId);
  if (exists) {
    throw new Error('이미 도전 중');
  }

  // 3. 도전 등록
  return await userMissionRepo.create({
    userId,
    missionId,
  });
};