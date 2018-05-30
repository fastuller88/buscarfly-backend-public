'use strict';
var uuid = require('uuid');
var mongoose = require('mongoose');
var _ = require('underscore');
let pathImageLogo = ""
//const pathImageLogo = 'D:/ProjectsWeb/ext/bus/ProjectsWebextbus/static/img/upload/'
//const pathImageLogo = '/Users/terra/lomodeboa/frontend/upload'

if (process.env.NODE_ENV === 'production') {
  pathImageLogo = "/usr/local/nginx/html/buscarfly.com/img/upload/"
} else {
  pathImageLogo = "D:/ProjectsWeb/ext/bus/ProjectsWebextbus/upload/"
   //pathImageLogo = '/Users/terra/lomodeboa/frontend/upload/'
}



let CompanyModel = mongoose.model('Companies_');
let CompanyPlacesModel = mongoose.model('CompanyPlaces');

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
  		const companyId = data.companyId
  		let unidades = data.data;

  		CompanyModel.findOne({_id: companyId}, (err, company) => {
  			if(err) {
  				console.log(err);
  			}
  			if(company) {
    		  upsertRoutes(companyId, unidades);
          tryToAddPlacesCompany(companyId, unidades);
        }else console.log("Company no encontrada")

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


exports.deleteRoute= function(req, res) {

  console.log("Intentando eliminar ruta")

  let idCompany = req.body.companyId
  let trayecto = req.body.trayecto

    // console.log(idCompany)
    // console.log(trayecto)

  CompanyModel.findOneAndUpdate(
    {_id:idCompany}, 
    { $pull: { unidades : {trayecto: trayecto}}}, function(err, company){
    if(err)
      res.status(500).send({message:err})
    else
      res.status(200).send({message:"OK"})
  })
}


exports.updateInfoCompany = function(req, res) {
  const data = req.body.data;
  const companyId =  req.body.id
  let query = { _id:  companyId};
  CompanyModel.findOneAndUpdate(
    query, 
    data,
    function(err, company) {    
      res.status(200).send({message: 'OK', company: company})   
  });   
}

exports.upload = function(req, res) {
  const companyId = req.body.companyId
  let nombreAleatorio = uuid.v4() + ".jpg";
  if (!req.files)
    return res.status(400).send({message: "No se ha subido el archivo"});
  let sampleFile = req.files.foo;
  sampleFile.mv(pathImageLogo+nombreAleatorio, function(err) {
  if (err)
    return res.status(500).send(err);
    //updateLogoCompany(companyId, nombreAleatorio)
    res.status(200).send({message: "Archivo subido", nameFile: nombreAleatorio})
  });
};  


function updateLogoCompany(idCompany, nameFile){

  const data = req.body;
  const companyId =  data.id
  let query = { _id:  idCompany};
  let update = {logo: nameFile};  
  
  CompanyModel.findOneAndUpdate(
    query, 
    update,
    function(err, user) {    
      console.log("Logo company updated")
  });  

}

function tryToAddPlacesCompany(companyId, routes){
 
    _.each(routes, function(route){
  // for(let i=0; i < routes.length; i++){

  //  CompanyPlacesModel.update({ _id: companyId }, { $push: { 'unidades': routes[i] } }, (err, msg) => {
  //   if(err) {
  //       console.log(err);
  //     }
  //     console.log('Updated!! ' + msg);
  // });
      _.each(route.horarios, function(horario){
        console.log(horario.lugar_origen)
        console.log(horario.lugar_destino)

          // CompanyPlacesModel.findOneAndUpdate({
          //     id_company: companyId,
          //     places.value: horario.lugar_origen
          // }, update, {
          //     upsert: true,
          //     new: true,
          //     overwrite: true // works if you comment this out
          // }, function(err, model) {
          //   if(err)
          //     console.log(err)
          //   else
          //     console.log("se agrega places")

          // });










      });
      

});  

}