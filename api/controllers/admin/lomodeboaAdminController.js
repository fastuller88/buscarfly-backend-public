'use strict';
var mongoose = require('mongoose');
var _ = require('underscore');

let CompanyModel = mongoose.model('Companies_');

function upsertRoutes(companyId, routes) {
	routes = _.map(routes, (item) => {
		item._id = new mongoose.Types.ObjectId;
		return item;

	});
 
  for(let i=0; i < routes.length; i++){
	 //CompanyModel.update({ _id: companyId }, { $pusht: { 'unidades': { $each: routes } } }, (err, msg) => {
	 CompanyModel.update({ _id: companyId }, { $push: { 'unidades': routes[i] } }, (err, msg) => {
		if(err) {
				console.log(err);
			}
			console.log('Updated!! ' + msg);
	});

}

}

exports.newRoute = function(req, res) {

	console.log('Intentando registrar nueva ruta');
	const data = req.body;
  //console.log(data);
  //console.log(data.horarios);

  	if(!_.has(data, 'userId') || !_.has(data, 'data')) {
  		// Throw an error
  	} else {
  		const userId = data.userId;
  		const companyId = '5adfc43448604e22e9ff9d67' // Esto debe ser reemplazado con la compania a la que el usuario pertenece
  		let unidades = data.data;

  		CompanyModel.findOne({_id: companyId}, (err, company) => {
  			if(err) {
  				console.log(err);
  			}
  			if(!company) { // JUST FOR TESTING PURPOSES. IT MUST FIND THE RECORD
  				let newCompany = new CompanyModel({
    				// "_id": new mongoose.Types.ObjectId,
    				"_id": '5adfc43448604e22e9ff9d67',
				    "cooperativa" : "14 de Octubre",
				    "tipo" : "Bus",
				    "direccion" : "",
				    "telefono" : "",
				    "web" : "",
    				"unidades": []
    			});
    			newCompany.save((err, msg) => {
    				if(err) {
		  				console.log(err);
		  			} else {
		  				console.log('Saved!! ' + msg);
		  				upsertRoutes(companyId, unidades);	
		  			}
		  			

    			})
    		} else {
    			console.log('Found it!!');
    		}

    		upsertRoutes(companyId, unidades);

    	});

  		res.status(200).send({message: "Ruta registrada correctamente"});	
  	}

};

exports.findCompany = function(req, res) {
  const companyId = req.params.id
  CompanyModel.findOne({_id: companyId}, (err, company) => {
    if (err) 
      res.status(500).send({message: 'Error: ${err}'})
    else{
      res.status(200).send({message: 'OK', company: company})   
    }
  });
}


exports.updateInfoCompany = function(req, res) {

  const data = req.body;
  const companyId = req.params.id

  let query = { _id:  companyId};
  let update = {data};  

  console.log(update)
  
  CompanyModel.findOneAndUpdate(
    query, 
    update,
    function(err, user) {    
      console.log("Updated company in user")
  });   
}



