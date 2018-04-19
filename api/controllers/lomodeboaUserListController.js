'use strict';
//const service = require ('../services/index');
var uuid = require('uuid');
var dias_expiracion = 15;
var mongoose = require('mongoose');
const moment = require('moment')
var mail = require('../services/mail');
var services = require('../services/');
var emailCheck = require('email-check');
var bcrypt = require('bcrypt');
var kickbox = require('kickbox').client('EXAMPLE_KICKBOX_KEY_NOT_VALID').kickbox();
var BCRYPT_SALT_ROUNDS = 12;
var frontend = 'https://mitierra.sot.gob.ec';
var url_imagen = frontend + '/static/img';
moment.locale('es');

var cabecera='<div style="background:#004fa6"><img src="http://mitierra.sot.gob.ec/static/img/banner_sot_correo.png" /></div>';

var footer= `<h3>Saludos cordiales,</h3>
    <h3>Superintendencia de Ordenamiento Territorial, Uso y Gestión del Suelo</h3><br/><br/>
    <span>Nota: Revisar la BANDEJA DE CORREO NO DESEADO, por favor marcarlo como correo seguro y agregar 
    nuestra cuenta a sus contactos, de esta forma los mensajes posteriores llegarán directo a la 
    BANDEJA DE ENTRADA</span><br/><br/>
    <div style="background:#004fa6;height:40px;font-family:Arial,sans-serif;color:#ffffff;line-height:40px;text-align:center"></div>`


Usuario = mongoose.model('Usuarios');

exports.reset_password_token = function(req, res) {
  var isUserValid = false;
  var isTokenValid = false;
  var mensaje = "Nada";
  var token = req.body.token;  
  var query = { reset_clave_token: token };   
  Usuario.find((query), function(err, user) {
    if(err)
      res.send(err);  
    if(user.length>0){
      if(services.verificarTokenReset(token)) 
      {
        bcrypt.hash(req.body.password, BCRYPT_SALT_ROUNDS)
          .then(function(hashedPassword) {
              var query2 = { _id: user[0]._id };
              var update = {clave: hashedPassword, reset_clave_token: "ninguna"};
              Usuario.findOneAndUpdate(
                query2, 
                update,
                function(err, user) {
                  var cuerpoMail = llenarPlantillaConfirmacionResetPwdMail(user);
                  mail.enviarMail(cuerpoMail);        
                  res.status(200).send({message:"ok"})
              });             
          })
      } else res.status(200).send({message:"El tiempo ha caducado"})   
    } else res.status(200).send({message:"No se encuentra el usuario"})
  });   
};

exports.reset_password = function(req, res) {
  console.log(req.params.email)
  var query = { email: req.params.email };
  Usuario.findOneAndUpdate(
    query, 
    {$set:{reset_clave_token:services.createTokenReset(req.params.email)}}, { new: true },
    function(err, user) {
      if (err) res.status(500).send({message: 'No se encuentra usuario: ${err}'});
      if(user){
        var cuerpoMail = llenarPlantillaResetPasswordMail(user);
        mail.enviarMail(cuerpoMail);        
        res.status(200).send({message:'ok'})
      }else res.status(200).send({message:'No existe el usuario'})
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
    if(user.length > 0) res.status(200).send({message:'fail'})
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
              telefono: req.body.telefono,
              email: req.body.email,
              clave: hashedPassword,
              tipo: "companie"
            });

            new_user.save((err) => {
              if (err) {
                console.log(err)
                res.status(500).send({message: 'Error al crear usuario: ${err}'})
              }
              else{
                res.status(200).send({idToken: services.createToken(new_user), localId: new_user._id, expiresIn: moment().add(dias_expiracion, 'days').unix() })
                var cuerpoMail = llenarPlantillaSingUpMail(new_user);
                //mail.enviarMail(cuerpoMail);
              }
            });  
    })  
};

function llenarPlantillaMail(reporte, usr, qr_code){
  return {
    destinatario: usr.email, 
    asunto:"Confirmación de recepción de la denuncia", 
    html: cabecera + 
    `
    <h3>Estimado/a ${usr.nombre} ${usr.apellido},</h3>
    <br/>
    <span>La Superintendencia de Ordenamiento Territorial, 
    Uso y Gestión del Suelo, agradece la información proporcionada y 
    confirma la recepción de la denuncia ciudadana Nro. <b>${reporte.codigo_denuncia}</b></span>
    <br/><br/>
    <span>Para efectos de su vigilancia y seguimiento se proporciona la siguiente información:</span>
    <br/><br/>
    <span><b>Denuncia ciudadana número: </b>${reporte.codigo_denuncia}<br/>
    <span><b>Coordenadas: </b> Lon ${reporte.coordenadas.longitud}, Lat ${reporte.coordenadas.latitud}<br/>
    <span><b>Dirección del hecho denunciado: </b>${reporte.direccion} ${reporte.direccion_numero}, 
    ${reporte.parroquia}, ${reporte.canton}, ${reporte.provincia}</span><br/>    
    <span><b>Referencias de la ubicación: </b>${reporte.referencia_direccion}</span><br/>
    <span><b>Descripción detallada de la denuncia: </b>${reporte.descripcion}</span><br/>
    <span><b>Fecha de ingreso: </b>${moment().format('MMMM Do YYYY, h:mm:ss a')}</span><br/>
    `
    + footer
  }
}

function llenarPlantillaSingUpMail(usr){
  return {
    destinatario: usr.email, 
    asunto:"Bienvenido a MiTierra", 
    html: cabecera +
    `<h3>Estimado/a ${usr.nombre} ${usr.apellido} bievenido a MiTierra</h3>
    `
    +footer
  }
}

function llenarPlantillaResetPasswordMail(usr){
  let enlace = frontend+"/reset/"+usr.reset_clave_token;
  return {
    destinatario: usr.email, 
    asunto:"Recordar contraseña MiTierra", 
    html: cabecera +
    `<h3>Estimado/a ${usr.nombre} ${usr.apellido},</h3>
    <br/>
    <p>Haga click en el siguiente enlace, válido por 15 minuntos, para restablecer su contraseña <a href="${enlace}">${enlace}</a></>
    `
    +footer
  }
}

function llenarPlantillaConfirmacionResetPwdMail(usr){
  return {
    destinatario: usr.email, 
    asunto:"Confirmación de cambio de contraseña", 
    html: cabecera +
    `<h3>Estimado(a) ${usr.nombre} ${usr.apellido} su contraseña ha sido cambiada con éxito</h3>
    `
    +footer
  }
}