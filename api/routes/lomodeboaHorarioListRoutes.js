'use strict';
module.exports = function(app) {
  var lomodeboaHorarioListControllers = require('../controllers/lomodeboaHorarioListController');

  app.route('/lomodeboa/schedule/:lugar_salida/:lugar_destino/:company/:date_salida')
    .get(lomodeboaHorarioListControllers.searchSchedules)    

};