'use strict';
module.exports = function(app) {
  var lomodeboaTrayectoListControllers = require('../controllers/lomodeboaTrayectoListController');

 //Obtener lugares
  app.route('/lomodeboa/trayectos')
    .get(lomodeboaTrayectoListControllers.list_all_trayectos) 
};