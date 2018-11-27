'use strict';
const moment = require('moment');
let mongoose = require('mongoose');
var _ = require('underscore');
var _l = require('lodash');
let CompanyModel = mongoose.model('Companies_');
let tiempoHoraAntesSalida = 1 


exports.searchSchedules = function(req, res) {
  console.log('Intentando recuperar horarios')
  const data = req.body;
  const nowDate = moment().format("MM-DD-YYYY")

  let salida = data.salida
  let destino = data.destino
  
  let date_salida = data.date_salida
  let company = data.companyId
  let resultado_horarios =[];

  let horaSalida = "00:00"
  let dateSalidaConvert = moment(date_salida, "DD-MM-YYYY").format("MM-DD-YYYY")	
  let nowDayOfWeek = moment(date_salida, "DD-MM-YYYY").format("dddd")

	if(dateSalidaConvert.toString() == nowDate.toString()){
		console.log("misma fecha")
		horaSalida = moment().add(tiempoHoraAntesSalida, "hour").format('HH:mm').toString(); 
	}


  let salidaCityOrElse = salida.type == 'city' ? 'city' : 'name';
  let destinoCityOrElse = destino.type == 'city' ? 'city' : 'name';

  let filter = []


  if(company==-1){
  		filter = [ 
					{"unidades.horarios.lugar_origen.city": salida.city}, 
					{"unidades.horarios.lugar_origen.country": salida.country},
					//{salidaCityOrElse : salida.name},					
					{"unidades.horarios.lugar_destino.city": destino.city},
					{"unidades.horarios.lugar_destino.country":destino.country},
					//{destinoCityOrElse : destino.name}
				]
  }else{
  		filter = [ 
					{"unidades.horarios.lugar_origen.city": salida.city}, 
					{"unidades.horarios.lugar_origen.country": salida.country},
					//{salidaCityOrElse : salida.name},					
					{"unidades.horarios.lugar_destino.city": destino.city},
					{"unidades.horarios.lugar_destino.country":destino.country},
					//{destinoCityOrElse : destino.name},
					{"_id" : company}
				]  	
  }
  
	CompanyModel.find(
	{ 
		$and: filter
	}
	).lean().exec(function(err, data){
		if(err){
      	res.status(500).send({message: 'Error al crear buscar horarios: ${err}'})
      }else{
		   let len = data.length;
		   //console.log("Numero de empresas resultado :" + len)
		   
		   let resultado =[]

		  	for(let i=0; i< data.length; i++){
		  		for(let j=0; j< data[i].unidades.length; j++){
		  			for(let k=0; k< data[i].unidades[j].horarios.length; k++){
		  				console.log(data[i].unidades[j].horarios[k].lugar_destino[destinoCityOrElse])
		  				console.log(destino.name)
		  					if(data[i].unidades[j].horarios[k].lugar_origen.city===salida.city
		  						&& data[i].unidades[j].horarios[k].lugar_destino.city===destino.city
		  						&& (data[i].unidades[j].horarios[k].hora_salida >= horaSalida)
		  						&& _.contains(data[i].unidades[j].horarios[k].dias, _l.upperFirst(nowDayOfWeek))
		  						&& data[i].unidades[j].horarios[k].lugar_origen[salidaCityOrElse] === salida.name
		  						&& data[i].unidades[j].horarios[k].lugar_destino[destinoCityOrElse] === destino.name
		  						&& data[i].unidades[j].horarios[k].isreservable === true
		  						){
		  					
		  						let duracion = moment(data[i].unidades[j].horarios[k].duracion, 'HH:mm').format('HH:mm');
		  						let duracion_horas = moment.duration(duracion)
								let time_salida = moment(data[i].unidades[j].horarios[k].hora_salida, 'HH:mm').format('HH:mm');
								let time_llegada = moment(time_salida, 'HH:mm').add(duracion_horas).format('HH:mm');		
				  				let new_horarios = 
				  				{
				  					"id"		  : data[i]._id,
				  					"idUnidad"	  : data[i].unidades._id,
				  					"cooperativa" : data[i].cooperativa,
				  					"logo" 		  : data[i].logo,
	                  		"ciudad_origen" : data[i].unidades[j].horarios[k].lugar_origen.city,
				  					"pais_origen" : data[i].unidades[j].horarios[k].lugar_origen.country,
				  					"lugar_origen" : data[i].unidades[j].horarios[k].lugar_origen.name,
				  					"ciudad_destino" : data[i].unidades[j].horarios[k].lugar_destino.city,	  					
				  					"lugar_destino" : data[i].unidades[j].horarios[k].lugar_destino.name,
	                  		"pais_destino" : data[i].unidades[j].horarios[k].lugar_destino.country,
				  					"categoria" 	: data[i].unidades[j].horarios[k].tipo,
				  					"hora_salida" : time_salida,
				  					"hora_llegada" : time_llegada,
				  					"precio"	  : data[i].unidades[j].horarios[k].precio,
				  					"dias"        : data[i].unidades[j].horarios[k].dias,
				  					"trayecto" : data[i].unidades[j].trayecto,
				  					"duracion"   : duracion + ' h',
				  					"isreserva"   : data[i].unidades[j].isreserva,
	                  		"id_horarios" :   data[i].unidades[j].horarios[k]._id,
	                  		"cambios" : "Directo",
	                  		"tipo" : data[i].tipo,
	                  		"isreservable": data[i].unidades[j].horarios[k].isreservable
				  				}
				  				resultado.push(new_horarios)	  						
		  					}
		  			}
		  		}
		  	}
	      //rutaMasCorta(peticion_lorigen, peticion_ldestino)
		  	let resultado_ordenado = sortByKey(resultado, 'hora_salida')
		  	res.send(resultado_ordenado)
		  
	}
	});    
};


function sortByKey(array, key) {
    return array.sort(function(a, b) {
        let x = a[key]; let y = b[key];
        return ((x < y) ? -1 : ((x > y) ? 1 : 0));
    });
}