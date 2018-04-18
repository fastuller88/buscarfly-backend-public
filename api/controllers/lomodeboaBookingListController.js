'use strict';

var mongoose = require('mongoose');

Booking = mongoose.model('Booking');

const moment = require('moment')

exports.create_booking = function(req, res) {

  const endMoment =  moment().add(10, 'seconds').unix()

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
    tiempo_fin: endMoment,
    tramo: req.body.tramo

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
    else
      if(booking.tiempo_fin > moment().unix())
        res.status(200).send({message: 'OK', booking: booking})
      else{

        console.log("Intentando quitar reservar de asiento")
        const id_horario = booking.id_horario
        const fecha_salida = booking.fecha_salida  
        const tramo_reser =  {tramo: booking.tramo} 
        //const numero_asiento = req.body.numero_asiento   

        //******************************************** hacer un loop para cada asiento ir borrando 
        console.log(booking._id) 

        VirtualTransport.findOneAndUpdate({
          "$and":[
            {"id_horario" : id_horario},
            {"fecha_salida": fecha_salida}, 
            "asientos.numero_asiento" : numero_asiento}, 
          ]}, 
          {$pull : {"asientos.$.tramo_reservado": tramo_reser}}, 
          function(err, vt) {
            if (err) {
              //res.status(500).send({message: 'Error al eliminar tramo reserva: ${err}'});
              
            }else{
              console.log(vt)
              //vt.asientos(numero_asiento).tramo_reservado().remove();
              //res.status(200).send({message: "Tramo reserva eliminado correctamente"})
            }
          });          
        res.status(200).send({message: 'FAIL'})
      }
    

  });

};

// exports.verify = function(req, res) {

//   console.log("Intentando verificar booking")
//   Booking.findOne( {"_id": req.params.id_booking}, function (err, booking) {
//     if (err) 
//       res.status(500).send({message: 'Error: ${err}'})
//     else
//       if(booking.is_active)
//         res.status(200).send({message: 'OK', booking: booking})
//       else
//         res.status(200).send({message: 'FAIL'})
    

//   });

// };




