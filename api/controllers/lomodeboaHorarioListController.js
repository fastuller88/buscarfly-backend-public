'use strict';
const moment = require('moment');
let mongoose = require('mongoose');

let CompanyModel = mongoose.model('Companies_');


exports.searchSchedules = function(req, res) {
  console.log('Intentando recuperar horarios')
  let peticion_lorigen = req.params.lugar_salida
  let peticion_ldestino = req.params.lugar_destino	
  let company = req.params.company
  let resultado_horarios =[];
  let filter = []
  if(company==-1){
  		filter = [ 
					{"unidades.horarios.lugar_origen.lugar":peticion_lorigen}, 
					{"unidades.horarios.lugar_destino.lugar":peticion_ldestino},
				]
  }else{
  		filter = [ 
					{"unidades.horarios.lugar_origen.lugar":peticion_lorigen}, 
					{"unidades.horarios.lugar_destino.lugar":peticion_ldestino},
					{"_id" : company}
				]  	
  }
  
	CompanyModel.find(
	{ 
		$and: filter
	}
	).lean().exec(function(err, data){

		if(err)
      		res.send(err)

	   let len = data.length;
	   console.log("Numero de empresas resultado :" + len)
	   
	   let resultado =[]

	  	for(let i=0; i< data.length; i++){
	  		for(let j=0; j< data[i].unidades.length; j++){
	  			for(let k=0; k< data[i].unidades[j].horarios.length; k++){
	  					if(data[i].unidades[j].horarios[k].lugar_origen.lugar===peticion_lorigen 
	  						&& data[i].unidades[j].horarios[k].lugar_destino.lugar===peticion_ldestino){
	  						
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
                  "ciudad_origen" : data[i].unidades[j].horarios[k].lugar_origen.lugar,
			  					"pais_origen" : data[i].unidades[j].horarios[k].lugar_origen.country,
			  					"lugar_origen" : data[i].unidades[j].horarios[k].lugar_origen.lugar,
			  					"ciudad_destino" : data[i].unidades[j].horarios[k].lugar_destino.lugar,	  					
			  					"lugar_destino" : data[i].unidades[j].horarios[k].lugar_destino.lugar,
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
                  		"tipo" : data[i].tipo
			  				}
			  				resultado.push(new_horarios)	  						
	  					}
	  			}
	  		}
	  	}
      //rutaMasCorta(peticion_lorigen, peticion_ldestino)
      console.log(resultado)
	  	let resultado_ordenado = sortByKey(resultado, 'hora_salida')
	  	res.send(resultado_ordenado)

	});    
};


function sortByKey(array, key) {
    return array.sort(function(a, b) {
        let x = a[key]; let y = b[key];
        return ((x < y) ? -1 : ((x > y) ? 1 : 0));
    });
}