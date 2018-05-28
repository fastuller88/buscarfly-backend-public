'use strict';
module.exports = function(app) {
  var lomodeboaAdminController = require('../../controllers/admin/lomodeboaAdminController');
  // var lomodeboaConfigurationController = require('../controllers/lomodeboaConfigurationController');

  app.route('/lomodeboa/routes/new')
    .post(lomodeboaAdminController.newRoute)

  app.route('/lomodeboa/routes/delete')
    .post(lomodeboaAdminController.deleteRoute)    

  app.route('/lomodeboa/admin/company/:id')
    .get(lomodeboaAdminController.findCompany)    

  app.route('/lomodeboa/admin/company')
    .post(lomodeboaAdminController.updateInfoCompany)    

  app.route('/lomodeboa/upload')
    .post(lomodeboaAdminController.upload);            
};