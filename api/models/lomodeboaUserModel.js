'use strict';
var mongoose = require('mongoose');  
var Schema = mongoose.Schema;

var UserSchema = new Schema({
  nombre: {
    type: String,
    required: 'El nombre de usuario es requerido'
  },
  numero_id: {
    type: String
  },
  telefono: {
    type: String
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
  },
  verificado: Boolean,
  tipo: String
});

module.exports = mongoose.model('Usuarios', UserSchema);



