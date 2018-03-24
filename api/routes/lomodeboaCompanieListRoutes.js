'use strict';
module.exports = function(app) {
  var lomodeboaCompanieListControllers = require('../controllers/lomodeboaCompanieListController');

 //Obtener lugares
  app.route('/lomodeboa/companies')
    .get(lomodeboaCompanieListControllers.list_all_companies) 

  app.route('/lomodeboa/companies/trayectos/:lugar_salida/:lugar_destino')
    .get(lomodeboaCompanieListControllers.list_companies_for_trayecto)     
};