const missionService = require('../services/missionService');

exports.challengeMission = async (req, res) => {
  try {
    const userId = 1; // 과제 조건: 특정 유저
    const { missionId } = req.body;

    const result = await missionService.challengeMission(userId, missionId);

    res.json({ message: '미션 도전 완료', data: result });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};