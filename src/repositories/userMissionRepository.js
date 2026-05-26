const UserMission = require('../models/usermission');

exports.exists = (userId, missionId) => {
  return UserMission.findOne({ where: { userId, missionId } });
};

exports.create = (data) => {
  return UserMission.create(data);
};