'use strict';
var mongoose = require('mongoose');  
var Schema = mongoose.Schema;

var UserSchema = new Schema({
  nombre: {
    type: String,
    required: 'El nombre de usuario es requerido'
  },
  apellido: {
    type: String,
    required: 'El nombre de usuario es requerido'
  },  
  ci: {
    type: String,
    required: 'La cedula es requerido'
  },
  telefono: {
    type: String,
    required: 'EL teléfono es requerido'
  },    
  email: {
    type: String,
    required: 'El email es neceario'
  },     
  clave: {
    type: String,
    required: 'La clave es necesaria'
  },  
  fecha_creacion: {
    type: Date,
    default: Date.now
  },
  estado: {
    type: [{
      type: String,
      enum: ['activo', 'desactivo']
    }],
    default: ['activo']
  }
});

module.exports = mongoose.model('Usuarios', UserSchema);



