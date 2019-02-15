"use strict";
module.exports = function(app) {
  var lomodeboaPlaceListControllers = require("../controllers/lomodeboaPlaceListController");

  //Obtener lugares
  app
    .route("/lomodeboa/places")
    .get(lomodeboaPlaceListControllers.list_all_places);

  //Obtener lugares por empresa
  app
    .route("/lomodeboa/company/places/:company")
    .get(lomodeboaPlaceListControllers.list_all_places_for_company);

  //Obtener lugares por empresa filtro
  app
    .route("/lomodeboa/company/places/filter/:place/:company")
    .get(lomodeboaPlaceListControllers.filter_places_company);

  //Obtener un lugar
  app
    .route("/lomodeboa/places/:lugar/:country")
    .get(lomodeboaPlaceListControllers.find_one_place);

  // Filtrar lugares
  app
    .route("/lomodeboa/places/filter/:place/:country")
    .get(lomodeboaPlaceListControllers.filter_places);

  //ingresar un lugar en lugares companus
  app
    .route("/lomodeboa/places/new")
    .post(lomodeboaPlaceListControllers.save_new_place);

  //editar un lugar
  app
    .route("/lomodeboa/places/edit")
    .post(lomodeboaPlaceListControllers.editPlace);

  //eliminar un lugar
  app
    .route("/lomodeboa/places/delete")
    .post(lomodeboaPlaceListControllers.deletePlace);
};
