'use strict';

var mongoose = require('mongoose');

Booking = mongoose.model('Booking');

exports.create_booking = function(req, res) {

  console.log("Intentando crear new Booking")
  const new_booking = new Booking({
    id_horario: req.body.id_horario,
    fecha_salida: req.body.fecha_salida,
    hora_salida: req.body.hora_salida,
    hora_llegada: req.body.hora_llegada,
    nombre_cooperativa: req.body.nombre_cooperativa,
    ciudad_origen: req.body.ciudad_origen,
    direccion_origen: req.body.direccion_origen,
    pais_origen: req.body.pais_origen,
    ciudad_destino: req.body.ciudad_destino,
    direccion_destino: req.body.direccion_destino,
    pais_destino: req.body.pais_destino,    
    via: req.body.via,    
    precio: req.body.precio,
    duracion: req.body.duracion,
    logo: req.body.logo,
    valor_servicio: req.body.valor_servicio,
    numero_personas: req.body.numero_personas,
    is_active: req.body.is_active,

  });
  new_booking.save((err, booking) => {
    if (err) 
      res.status(500).send({message: 'Error al ingresar Booking: ${err}'})
    res.status(200).send({message: 'OK', id_booking: booking._id})
  }); 

};

exports.find_booking = function(req, res) {

  console.log("Intentando encontrar booking")

  Booking.findOne( {"_id": req.params.id_booking}, function (err, booking) {
    if (err) 
      res.status(500).send({message: 'Error: ${err}'})
    res.status(200).send({message: 'OK', booking: booking})

  });

};




