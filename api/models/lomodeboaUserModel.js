'use strict';
var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var UserSchema = new Schema({
  _id: {
    type: Schema.Types.ObjectId
  },  
  name: {
    type: String,
    required: 'El nombre de usuario es requerido'
  },
  company: {type: Schema.Types.ObjectId, ref: 'Companies_'},
  phone: {
    type: String
  },
  email: {
    type: String,
    required: 'El email es neceario'
  },
  password: {
    type: String,
    required: 'La clave es necesaria'
  },
  date_creation: {
    type: Date,
    default: Date.now
  },
  status: {
    type: [{
      type: String,
      enum: ['enable', 'disabled']
    }],
    default: ['enable']
  },
  role: String,
  token: String,
  reset_password_token: {
    type: String
  }
});

module.exports = mongoose.model('Users', UserSchema);



