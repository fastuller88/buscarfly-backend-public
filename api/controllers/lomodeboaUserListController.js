'use strict';
//const service = require ('../services/index');
var uuid = require('uuid');
var dias_expiracion = 360;
var mongoose = require('mongoose');
const moment = require('moment')
var mail = require('../services/mail');
var services = require('../services/');
var emailCheck = require('email-check');
var bcrypt = require('bcrypt');
var kickbox = require('kickbox').client('EXAMPLE_KICKBOX_KEY_NOT_VALID').kickbox();
var BCRYPT_SALT_ROUNDS = 12;


Usuario = mongoose.model('Usuarios');

exports.reset_password = function(req, res) {
 var query = { email: req.params.email };
  Usuario.find((query), function(err, user) {
    if(err)
      res.send(err);
    if(user.length>0){
       var cuerpoMail = llenarPlantillaResetPasswordMail(user[0]);
       mail.enviarMail(cuerpoMail);        
       res.status(200).send({message:'Email encontrado'})
    }else
    res.status(200).send({message:'Email no encontrado'})
    
   });
};

exports.verificar_email_existe = function(req, res) {
  kickbox.verify(req.params.email, function (err, response) {
    // Let's see some results
    if(response.body.result==="deliverable")
      res.status(200).send({message:'ok'})
    else
      res.status(200).send({message:'El email no es posible registrar'})
  });          
};

exports.verificar_usuario_email = function(req, res) {
 var query = { email: req.params.email };
  Usuario.find((query), function(err, user) {
    if(err)
      res.send(err);  
    if(user.length>0) res.status(200).send({message:'fail'})
    else res.status(200).send({message:'ok'})
  
   });
};

exports.verificar_usuario = function(req, res) {
  var query = { email: req.params.email };
  var respuesta = 'idToken: null';
  Usuario.find((query), function(err, user) {
    if(err){
       res.send(err);
       console.log(err);
    }else{
      if(user[0]){
        bcrypt.compare(req.params.password, user[0].clave).then(function (samepassword){
          if(samepassword)  
            res.status(200).send({idToken: services.createToken(user), 
              localId: user[0]._id, expiresIn: 
              moment().add(dias_expiracion, 'days').unix() })
        })
      }else res.status(304).send({message: 'No se encuentra el usuario'})
    }
  });
};

exports.crear_usuario = function(req, res) {
  bcrypt.hash(req.body.password, BCRYPT_SALT_ROUNDS)
    .then(function(hashedPassword) {
            const new_user = new Usuario({
              nombre: req.body.nombre,
              apellido: req.body.apellido, 
              ci: req.body.ci,
              telefono: req.body.telefono,
              email: req.body.email,
              clave: hashedPassword
            });

            new_user.save((err) => {
              if (err) res.status(500).send({message: 'Error al crear usuario: ${err}'})
              res.status(200).send({idToken: services.createToken(new_user), localId: new_user._id, expiresIn: moment().add(dias_expiracion, 'days').unix() })
              var cuerpoMail = llenarPlantillaSingUpMail(new_user);
              mail.enviarMail(cuerpoMail);
            });  
    })  
};



function createQrCodePng(codigo){
  var qr = require('qr-image');
  return qr.imageSync(codigo, { type: 'png', size: 7})  
}

function llenarPlantillaMail(reporte, usr, qr_code){
  return {
    destinatario: usr.email, 
    asunto:"Confirmación de recepción de la denuncia", 
    html: 
    `
    <h3>Estimado ${usr.nombre} ${usr.apellido},</h3>
    <br/>
    <b>Su denuncia número ${reporte.codigo_denuncia} ha sido receptada con la siguiente información:</b>
    <br/>
    <div>${qr_code}</div>
    <b>Coordenadas: Lon: ${reporte.coordenadas.longitud}, Lat: ${reporte.coordenadas.latitud}</b><br/>
    <b>Dirección del hecho denunciado: ${reporte.direccion} ${reporte.direccion_numero}, 
    ${reporte.parroquia}, ${reporte.canton}, ${reporte.provincia}</b><br/>    
    <b>Referencias de la ubicación: ${reporte.referencia_direccion}</b><br/>
    <b>Descripción detallada de la denuncia: ${reporte.descripcion}</b><br/>
    <b>Fecha de ingreso: ${moment().format('MMMM Do YYYY, h:mm:ss a')}</b><br/>
    `
  }
}

function llenarPlantillaSingUpMail(usr){
  return {
    destinatario: usr.email, 
    asunto:"Bienvenido a MiTierra", 
    html: 
    `<h3>Estimado(a) ${usr.nombre} ${usr.apellido} bievenido a MiTierra</h3>
    `
  }
}

function llenarPlantillaResetPasswordMail(usr){
  return {
    destinatario: usr.email, 
    asunto:"Recordar contraseña MiTierra", 
    html: 
    `<h3>Estimado(a) ${usr.nombre} ${usr.apellido},</h3>
    <br/>
    <p>Su contraseña es: ${usr.clave}</>
    `
  }
}