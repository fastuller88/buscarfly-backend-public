'use strict';
var mongoose = require('mongoose');

// TransportType = mongoose.model('TransportType');

exports.newRoute = function(req, res) {

	console.log('Intentando registrar nueva ruta');
	const data = req.body;
  	console.log(data);

  	res.status(200).send({message: "Ruta registrada correctamente"});

  // TransportType.find({}, function(err, records) {
  //   if(err)
  //     res.send(err)
  //   res.json(records);
  //  });
};