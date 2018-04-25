'use strict';
module.exports = function(app) {
  var lomodeboaAdminController = require('../../controllers/admin/lomodeboaAdminController');
  // var lomodeboaConfigurationController = require('../controllers/lomodeboaConfigurationController');

  app.route('/lomodeboa/routes/new')
    .post(lomodeboaAdminController.newRoute)
};