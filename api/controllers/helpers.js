
  for(var i=0; i< t.length; i++){

 
    var id_empresa = t[i].id_empresa

    const new_trayecto = new Trayecto({
      _id: t[i].trayecto._id,   
      ciudad_origen: t[i].trayecto.ciudad_origen, 
      lugar_origen: t[i].trayecto.lugar_origen,  
      pais_origen: t[i].trayecto.pais_origen,  
      ciudad_destino: t[i].trayecto.ciudad_destino,  
      lugar_destino: t[i].trayecto.lugar_destino,  
      pais_destino: t[i].trayecto.pais_destino,  
      via: t[i].trayecto.via 
    });


    Companie.findOneAndUpdate(
      {"_id": id_empresa}, 
      {$push : {trayecto: new_trayecto}}, 
      function(err, tra) {
      if (err){
        console.log(err)
      }
      else console.log("importado");
      }); 



      for(var i=0; i< t.length; i++){

 
    var id_trayecto = t[i].id_trayecto

    const new_horario = new Horario({
      _id: t[i]._id,   
      hora_salida: t[i].horario.hora_salida, 
      precio: t[i].horario.precio,  
      dias: t[i].horario.dias,  
      tipo: t[i].horario.tipo,  
      duracion: t[i].horario.duracion,  
      isreserva: t[i].horario.isreserva 
    });


    Companie.findOneAndUpdate(
      {"_id": id_empresa}, 
      {$push : {horario: new_trayecto}}, 
      function(err, tra) {
      if (err){
        console.log(err)
      }
      else console.log("importado");
      }); 
  
  }









  'use strict';
var mongoose = require('mongoose');

var t = require('../../trayecto.json');

var h = require('../../horario2.json');

var jsonfile = require('jsonfile')


Place = mongoose.model('Places');

Companie = mongoose.model('Companies');

Trayecto = mongoose.model('Trayectos');

Horario = mongoose.model('Horarios');



var trayectos = new Promise(function(resolve, reject) {
  
  for(var i=0; i< t.length; i++){
    var id_empresa = t[i].id_empresa

    var actual_ho =[];

    for(var j=0; j< h.length; j++){

        var id_trayecto_horario = h[j].id_trayecto;

        if(t[i].trayecto._id == id_trayecto_horario){

          var new_horario = {
            _id: h[j].horario._id,   
            hora_salida: h[j].horario.hora_salida, 
            precio: h[j].horario.precio,  
            dias: h[j].horario.dias,  
            tipo: h[j].horario.tipo,  
            duracion: h[j].horario.duracion,  
            isreserva: h[j].horario.isreserva 
          };
          actual_ho.push(new_horario);     
      }
    }
    console.log(actual_ho)
    t[i].trayecto.horario = actual_ho;

  }
  resolve(t);

});

exports.list_all_places = function(req, res) {



  trayectos.then(function(resultado) {
    console.log(resultado);

    for(var i=0; i< resultado.length; i++){
        var id_empresa = resultado[i].id_empresa
        console.log("Iniciar escritura")
        Companie.findOneAndUpdate(
          {"_id": id_empresa}, 
          {$push : {trayecto: resultado[i].trayecto}}, 
          function(err, tra) {
          if (err){
            console.log(err)
          }
          else var a = err
          }); 
    }
  }, function(reason) {
    console.log(reason); // Error!
  });


/*  var file = t;
  var obj = {name: 'jsonP'}

  jsonfile.writeFile(file, obj, function (err) {
    console.error(err)
  })*/

 /*
     setTimeout(function() {

      console.log("Iniciar escritura")

      Companie.findOneAndUpdate(
        {"_id": id_empresa}, 
        {$push : {trayecto: t[i].trayecto}}, 
        function(err, tra) {
        if (err){
          console.log(err)
        }
        else console.log(tra);
        }); 

        console.log("fin");


    }, 5000); 

*/


  //console.log(t[0].trayecto.horario);

/*
  console.log('Intentando recuperar lugares')
  Place.find({}, function(err, place) {
    if(err)
      res.send(err)
    res.json(place)
   });

*/

  
};





