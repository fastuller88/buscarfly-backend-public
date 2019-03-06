"use strict";

var middleware = require('../../services/middleware');
 //.post(middleware.ensureAuthenticated, mitierraListaControles.ingresar_reporte);    

module.exports = function(app) {
  var lomodeboaAdminController = require("../../controllers/admin/lomodeboaAdminController");
  // var lomodeboaConfigurationController = require('../controllers/lomodeboaConfigurationController');

  app.route("/lomodeboa/routes/new").post(lomodeboaAdminController.newRoute);

  app
    .route("/lomodeboa/routes/update")
    .post(lomodeboaAdminController.updateRoute);

  app
    .route("/lomodeboa/routes/delete")
    .post(lomodeboaAdminController.deleteRoute);

  app
    .route("/lomodeboa/admin/company/:id")
    .get(lomodeboaAdminController.findCompany);

  app
    .route("/lomodeboa/admin/company")
    .post(lomodeboaAdminController.updateInfoCompany);

  app.route("/lomodeboa/upload").post(lomodeboaAdminController.upload);

  //agregar un nueva unidad de tranporte a la compania
  app
    .route("/lomodeboa/admin/transport/new")
    .post(lomodeboaAdminController.newTransportUnity);

  //agregar un nueva unidad de tranporte a la compania
  app
    .route("/lomodeboa/admin/transport/update")
    .post(lomodeboaAdminController.updateTransportUnity);

  //eliminar una unidad de transporte
  app
    .route("/lomodeboa/admin/transport/delete")
    .post(lomodeboaAdminController.deleteTransportUnity);

  //agregar un nueva unidad de tranporte a la compania
  app
    .route("/lomodeboa/admin/template/new")
    .post(lomodeboaAdminController.newTemplate);

  //agregar un nueva unidad de tranporte a la compania
  app
    .route("/lomodeboa/admin/template/update")
    .post(lomodeboaAdminController.updateTemplate);

  //eliminar template
  app
    .route("/lomodeboa/admin/template/delete")
    .post(lomodeboaAdminController.deleteTemplate);

  //agregar un nuevo precio
  app
    .route("/lomodeboa/admin/price/new")
    .post(lomodeboaAdminController.newPrice);
  //actualizar precio
  app
    .route("/lomodeboa/admin/price/update")
    .post(lomodeboaAdminController.updatePrice);
  //actualizar precio
  app
    .route("/lomodeboa/admin/price/delete")
    .post(lomodeboaAdminController.deletePrice);

  //recuperar una ruta
  app
    .route("/lomodeboa/admin/find/route/:id/:route")
    .get(lomodeboaAdminController.findRoute);

   
};
