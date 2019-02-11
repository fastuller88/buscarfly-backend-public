"use strict";
module.exports = function(app) {

  var lomodeboaPaymentControllers = require('../controllers/lomodeboaPaymentController');
  app
    .route("/lomodeboa/admin/payment/company/tour/:idCompany/:idTour")
    .get(lomodeboaPaymentControllers.getPayments);

};


