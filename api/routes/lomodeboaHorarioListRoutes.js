'use strict';
module.exports = function(app) {
  var lomodeboaHorarioListControllers = require('../controllers/lomodeboaHorarioListController');

 //Obtener lugares
  app.route('/lomodeboa/horarios')
    .get(lomodeboaHorarioListControllers.list_all_horarios) 
};