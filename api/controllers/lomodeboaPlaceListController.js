'use strict';

var mongoose = require('mongoose');

Place = mongoose.model('Places');
let CompanyPlacesModel = mongoose.model('Company_Places');
let PlacesModel = mongoose.model('Places_');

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


exports.filter_places_company = function(req, res) {
  const place = req.params.place;
  const company = req.params.company;
    console.log("aqui estamos" + place + "com" + company)
  console.log('Intentando filtrar lugares por '+ place );
  

  const query = {
    "places.value" : {
      $regex: place + '.*',
      $options: 'i'
    },
    "id_company": company
    }
  ;
  CompanyPlacesModel.find(query, function(err, places) {
    if(err) 
      res.send(err);
    console.log(places);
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


exports.save_new_place = function(req, res){
  const place =  req.body.place;
  const companyId = req.body.companyId;
  //console.log(place);
  //console.log(companyId);
  tryToAddPlacesCompany(companyId, place); //crea el docuemnto si no existe y agrega
  tryToAddPlaceToPlaces(place);
  tryToAddPlaceToPlaces(changeTypePlace(place))
};

//Agre el place o si no existe agrega y luego agrega
function tryToAddPlacesCompany(companyId, palce){
      CompanyPlacesModel.findOne( {"id_company": companyId}, 
        function (err, companyPlaces) {
          if (err) 
            console.log(err);
          if(companyPlaces)
            pushPlaceInCompany(companyId, palce)
          else
            addPlacesCompany(companyId, palce)
          }
          );
}

function addPlacesCompany(companyId, place){
  const companyPlacesModel = new CompanyPlacesModel({id_company: companyId, places: []});
    companyPlacesModel.save((err, companyPlaces)  => {
      if (err) 
        console.log(err)
      else
        pushPlaceInCompany(companyId, place)
    });
}

function pushPlaceInCompany(companyId, place){
  let filter = [ 
      {"places.value" : place.value},
      {"id_company": companyId}
    ]
    console.log(filter)
  CompanyPlacesModel.findOne(
    {$and: filter}
    ,function(err, respuesta) {

      console.log(respuesta);

      if(!respuesta){
        CompanyPlacesModel.findOneAndUpdate(
          {"id_company": companyId}, 
          {$push : {places: place}}, 
          function(err, place) {
          if (err) console.log("Error "+err)
          else console.log("lugar ingresado a Company_Places")
        });         
      }

    }); 
}

function tryToAddPlaceToPlaces(place){
    let filter = [ 
        {"value" : place.value}
      ]
    PlacesModel.findOne(
      {$and: filter}
      ,function(err, respuesta) {
        if(!respuesta)
          savePlaceInPlaces(place)
      }); 
}

function savePlaceInPlaces(place){
  const newPlace = new PlacesModel(place);
  newPlace.save((err) => {
    if (err)
      console.log(err)
    else
      console.log("Place agregado a Places_")
  });  

}

function changeTypePlace(place){
    let placeAux = place;
    placeAux.type ="city"
    placeAux.value = place.county + ', ' + place.administrative + ', '+place.country
    placeAux.name = placeAux.value
    placeAux.description = 'city'
    placeAux.nameStation = 'city',
    placeAux.postcode = ''
    return placeAux;
}