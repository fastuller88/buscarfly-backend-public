'use strict';
module.exports = function(app) {
  var lomodeboaHorarioListControllers = require('../controllers/lomodeboaHorarioListController');

  app.route('/lomodeboa/schedule/find')
    .post(lomodeboaHorarioListControllers.searchSchedules)    
};