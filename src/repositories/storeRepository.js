const Store = require('../models/store');

exports.findById = (id) => {
  return Store.findByPk(id);
};