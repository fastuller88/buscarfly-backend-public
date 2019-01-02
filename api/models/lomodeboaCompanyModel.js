'use strict';

var mongoose = require('mongoose');

var Schema = mongoose.Schema;

var RouteSchema = {}

var ScheduleSchema = {}

var PlaceSchema = {}

var CompanySchema = {}

var TransportSchema = {}

var TemaplateSchema = {}

var TimeTableSchema = {}

CompanySchema = new Schema({
  cooperativa: {
    type: String,
  },
  tipo: {
    type: String,
  },
  direccion: {
    type: String,
  },
  email: {
    type: String,
  },
  telefono: {
    type: String,
  },
  web: {
    type: String,
  },
  logo: String,
  verificado: {
    type: Boolean,
    default: false
  },
  fecha_creacion: {
    type: Date,
    default: Date.now
  },
  routes: [RouteSchema],
  transports: [TransportSchema],
  templates: [TemaplateSchema],
  //timetables: [TimeTableSchema],

});

TimeTableSchema = new Schema({
  _id: Schema.Types.ObjectId,
  name: String,
  active: Boolean,
  tours:[{
    _id: Schema.Types.ObjectId,
    date: Date,
    departure: String,
    overbooking: Boolean,
    lead: String,
    route: RouteSchema
  }]
});

TemaplateSchema = new Schema({
  _id: Schema.Types.ObjectId,
  name: String,
  active: Boolean,
  tours:[{
    _id: String,
    departure: String,
    overbooking: Boolean,
    lead: String,
    route: RouteSchema
  }]
});

TransportSchema = new Schema({
  _id: {
    type: Schema.Types.ObjectId
  },
  number: String,
  owner: String,
  floor: String,
  color: String,
  seats: [new Schema({floor: String, number: Number})]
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

RouteSchema = new Schema({
  _id: {
    type: Schema.Types.ObjectId
  },
  trayecto: {
    type: String,
  },
  name: {
    type: String,
  },
  trayecto_corto: {
    type: String,
  },
  trayecto_extendido: {
    type: String,
  },
  isreserva: {
    type: Boolean
  },
  fecha_creacion: {
    type: Date,
    default: Date.now
  },
  tracks: [ScheduleSchema]
});




ScheduleSchema = new Schema({
  _id: {
    type: Schema.Types.ObjectId
  },
  lugar_origen: [PlaceSchema],
  lugar_destino: [PlaceSchema],
  tramo: {
    type: String,
  },
  tramo_corto: {
    type: String,
  },
  tramo_extendido: {
    type: String,
  },
  hora_salida: {
    type: String,
  },
  duracion: {
    type: String,
  },
  isreservable: {
    type: Boolean
  }
});

module.exports = mongoose.model('Companies_', CompanySchema);
module.exports = mongoose.model('Routes', RouteSchema);
module.exports = mongoose.model('Schedules', ScheduleSchema);