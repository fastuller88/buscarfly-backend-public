'use strict';
module.exports = function(app) {
  var lomodeboaCompanieListControllers = require('../controllers/lomodeboaCompanieListController');
  var lomodeboaConfigurationController = require('../controllers/lomodeboaConfigurationController');

 //Obtener lugares
  app.route('/lomodeboa/companies')
    .get(lomodeboaCompanieListControllers.list_all_companies) 

  app.route('/lomodeboa/companies/trayectos/:lugar_salida/:lugar_destino')
    .get(lomodeboaCompanieListControllers.list_companies_for_trayecto)

  app.route('/lomodeboa/config/vehicle/types')
    .get(lomodeboaConfigurationController.getTransportType)    

  app.route('/lomodeboa/company/find/:idCompany')
    .get(lomodeboaCompanieListControllers.find_company)    
};