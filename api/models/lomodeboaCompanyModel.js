'use strict';

var mongoose = require('mongoose');

var Schema = mongoose.Schema;

var RouteSchema = {}

var ScheduleSchema = {}

var PlaceSchema = {}

var CompanySchema = {}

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
  unidades: [RouteSchema]
           
});

PlaceSchema = new Schema({
  _id: {
    type: String,
  },
  lugar: {
    type: String,
  },
  label: {
    type: String,
  },  
  tipo_lugar: {
    type: String,
  },
  country: {
    type: String,
  },
  coordenates:{
    longitud:{
      type: String
    },
    latitud:{
      type: String
    }    
  } 
});

RouteSchema = new Schema({
  _id: {
    type: Schema.Types.ObjectId
  },
  trayecto: {
    type: String,
  },
  hora_salida: {
    type: String
  },
  isreserva: {
    type: Boolean
  },
  fecha_creacion: {
    type: Date,
    default: Date.now
  },  
  horarios: [ScheduleSchema]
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
  hora_salida: {
    type: String,
  },
  precio: {
    type: Number,
  },
  dias: {
    type: String,
  }, 
  tipo: {
    type: String,
  },
  duracion: {
    type: String,
  }       
});

module.exports = mongoose.model('Companies_', CompanySchema);
module.exports = mongoose.model('Routes', RouteSchema);
module.exports = mongoose.model('Schedules', ScheduleSchema);