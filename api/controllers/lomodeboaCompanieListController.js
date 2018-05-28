'use strict';
var mongoose = require('mongoose');
const moment = require('moment');
const jsnx = require('jsnetworkx');

Companie = mongoose.model('Companies');

let CompanyModel = mongoose.model('Companies_');

exports.list_all_companies = function(req, res) {
  console.log('Intentando recuperar empresas')
  Companie.find({}, function(err, companie) {
    if(err)
      res.send(err)
    res.json(companie)
   });
};

exports.list_companies_for_trayecto2 = function(req, res) {
  var resultado_horarios =[];
  console.log('Intentando recuperar empresas por trayecto')
  
   Companie.find({
   	"$and":[
   		{'trayecto.ciudad_origen':"Cuenca"}, 
   		{'trayecto.ciudad_destino':"Loja"}
   	]
   }, 
   function(err, companie){
    if(err)
      res.send(err)


    var len = companie.length;
    var counter = 0;

    var data = companie.toJSON(); //turns it into JSON YAY!



   /*_.each(data.trayecto, function(sq){
        Question.findById(sq.question, function(err, q){
            sq.question = q;

            if(++counter == len) {
                res.send(data);
            }
        });
    });    */
  	
  	for(var i=0; i< data.length; i++){
  		  		var num = objLength(data[i].trayecto[0])
  		console.log(num);
  		for(var j=0; j< data[i].trayecto.length; j++){

  			for(var k=0; k< data[i].trayecto[j].horario.length; k++){
  				console.log(data[i].trayecto[j].horario[k]);
  			}
  		}
  	}


    res.json(companie)
   });  
};



exports.list_companies_for_trayecto = function(req, res) {
  
  var peticion_lorigen = req.params.lugar_salida
  var peticion_ldestino = req.params.lugar_destino	

  var resultado_horarios =[];
  console.log('Intentando recuperar empresas por trayecto')

	Companie.find({ 
		$and: [ {"trayecto.ciudad_origen":peticion_lorigen}, 
				{"trayecto.ciudad_destino":peticion_ldestino}]}).lean().exec(function(err, data){

		if(err)
      		res.send(err)

	    var len = data.length;
	    console.log("Numero de empresas resultado :" + len)
	    var resultado =[]

	  	for(var i=0; i< data.length; i++){
	  		for(var j=0; j< data[i].trayecto.length; j++){
	  			for(var k=0; k< data[i].trayecto[j].horario.length; k++){
	  					if(data[i].trayecto[j].ciudad_origen===peticion_lorigen && data[i].trayecto[j].ciudad_destino===peticion_ldestino){
	  						
	  						var duracion = moment(data[i].trayecto[j].duracion, 'HH:mm').format('HH:mm');
	  						var duracion_horas = moment.duration(duracion)
							  var time_salida = moment(data[i].trayecto[j].horario[k].hora_salida, 'HH:mm').format('HH:mm');
							  var time_llegada = moment(time_salida, 'HH:mm').add(duracion_horas).format('HH:mm');		
			
			  				var new_horario = 
			  				{
			  					"id"		  : data[i]._id,
			  					"cooperativa" : data[i].cooperativa,
			  					"logo" 		  : data[i].logo,
                  "ciudad_origen" : data[i].trayecto[j].ciudad_origen,
			  					"pais_origen" : data[i].trayecto[j].pais_origen,
			  					"lugar_origen" : data[i].trayecto[j].lugar_origen,
			  					"ciudad_destino" : data[i].trayecto[j].ciudad_destino,	  					
			  					"lugar_destino" : data[i].trayecto[j].lugar_destino,
                  "pais_destino" : data[i].trayecto[j].pais_destino,
			  					"tipo" 		  : data[i].tipo,
			  					"hora_salida" : time_salida,
			  					"hora_llegada" : time_llegada,
			  					"precio"	  : data[i].trayecto[j].horario[k].precio,
			  					"dias"        : data[i].trayecto[j].horario[k].dias,
			  					"duracion"   : duracion + ' h',
			  					"isreserva"   : data[i].trayecto[j].horario[k].isreserva,
                  "id_horario" :   data[i].trayecto[j].horario[k]._id,
                  "cambios" : "Directo"
			  				}
			  				resultado.push(new_horario)	  						
	  					}
	  			}
	  		}
	  	}
      rutaMasCorta(peticion_lorigen, peticion_ldestino)
	  	var resultado_ordenado = sortByKey(resultado, 'hora_salida')
	  	res.send(resultado_ordenado)

	});    
};



exports.find_company= function(req, res) {

  let idCompany = req.params.idCompany

  let filter = {_id: idCompany}

  CompanyModel.findOne(filter, function(err, company){
    if(err)
      res.status(500).send({message:err})
    else
      res.status(200).send(company)
  })
}



function sortByKey(array, key) {
    return array.sort(function(a, b) {
        var x = a[key]; var y = b[key];
        return ((x < y) ? -1 : ((x > y) ? 1 : 0));
    });
}

Place = mongoose.model('Places');

function rutaMasCorta(origen, destino){
  var penalizacionCambio = 1.0
  var lugares = []
  var trayectos = []
  var tiempo, edge
  var horas 
  Place.find({}, function(err, place) {
    if(err)
      console.log("Error al recuperar lugares")
    place.forEach(function(p) {
      lugares.push(p.lugar);     
    });    
    Companie.find({}).lean().exec(function(err, companie){
      if(err)
        console.log("Error al recuperar compnias")

      companie.forEach(function(c) {
        c.trayecto.forEach(function(t) {
          
          if(horas) horas = moment.duration(t.duracion).asHours()
            else horas = 20.0


          tiempo = (horas == 0) ? 20.0 : (horas + penalizacionCambio) ;
          console.log(tiempo)

          edge = [t.ciudad_origen, t.ciudad_destino, {weight:tiempo}]
          trayectos.push(edge);            
          
        });    
      });    

      var G = new jsnx.Graph();
      G.addNodesFrom(lugares);
      G.addEdgesFrom(trayectos);
      G.removeEdge(origen,destino);

     //var path  = jsnx.shortestPath(G, {source: origen, target: destino, weight: 'weight'});
      var path  = jsnx.shortestPath(G, {source: origen, target: destino});


      console.log(path)
      //console.log(trayectos)
     });



   });

}


