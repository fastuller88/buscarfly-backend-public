'use strict';

var mongoose = require('mongoose');

Place = mongoose.model('Places');

exports.list_all_places = function(req, res) {
  console.log('Intentando recuperar lugares')
  Place.find({}, function(err, place) {
    if(err)
      res.send(err)
    res.json(place)
   });
};


exports.find_one_place = function(req, res) {
  var lugar = req.params.lugar;
  var country = req.params.country;
  console.log('Intentando recuperar un lugar '+ lugar );
  var query = {lugar : lugar, country: country}
  Place.findOne(query, function(err, place) {
    if(err)
      res.send(err)
    res.json(place)
   });

};



