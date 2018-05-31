'use strict';

var mongoose = require('mongoose');

Place = mongoose.model('Places');
let CompanyPlacesModel = mongoose.model('Company_Places');

exports.list_all_places = function(req, res) {
  console.log('Intentando recuperar lugares')
  Place.find({}, function(err, place) {
    if(err)
      res.send(err)
    res.json(place)
   });
};


exports.list_all_places_for_company = function(req, res) {
  const company = req.params.company;
  console.log('Intentando recuperar lugares de empresa')
  CompanyPlacesModel.findOne({id_company: company}, function(err, companyPlaces) {
    if(err)
      res.send(err)
    res.json(companyPlaces.places)
   });
};



exports.filter_places = function(req, res) {
  const place = req.params.place;
  const country = req.params.country;
  console.log('Intentando filtrar lugares por '+ place );
  const query = {
    lugar : {
      $regex: place + '.*',
      $options: 'i'
    }, 
    country: country
  };

  Place.find(query, function(err, places) {
    if(err) res.send(err);
    res.json(places);
   });

};


exports.find_one_place = function(req, res) {
  const lugar = req.params.lugar;
  const country = req.params.country;
  console.log('Intentando recuperar un lugar '+ lugar );
  const query = {lugar : lugar, country: country};
  Place.findOne(query, function(err, place) {
    if(err)
      res.send(err)
    res.json(place)
   });

};



