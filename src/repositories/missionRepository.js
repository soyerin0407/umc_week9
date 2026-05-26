const Mission = require('../models/mission');

exports.findById = (id) => {
  return Mission.findByPk(id);
};