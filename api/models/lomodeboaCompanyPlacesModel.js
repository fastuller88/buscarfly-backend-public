'use strict';

var mongoose = require('mongoose');

var Schema = mongoose.Schema;

var PlaceSchema = {}

var CompanyPlacesSchema = {}

CompanyPlacesSchema = new Schema({
  id_company: Schema.Types.ObjectId,
  places: [PlaceSchema]
           
});

PlaceSchema = new Schema({
  _id: {
    type: String,
  },
  administrative: {
    type: String,
  },
  city: {
    type: String,
  },  
  country: {
    type: String,
  },
  countryCode: {
    type: String,
  },  
  county: {
    type: String,
  },
  latlng:{
    lat:{
      type: String
    },
    lng:{
      type: String
    }    
  },
  name: {
    type: String,
  },     
  suburb: {
    type: String,
  },    
  type: {
    type: String,
  },     
  value: {
    type: String,
  },   
});


module.exports = mongoose.model('CompanyPlaces', CompanyPlacesSchema);
