'use strict';
var mongoose = require('mongoose');

Horario = mongoose.model('Horarios');

exports.list_all_horarios = function(req, res) {

  console.log('Intentando recuperar horarios')
  Horario.find({}, function(err, horario) {
    if(err)
      res.send(err)
    res.json(horario)
   });
  
};

