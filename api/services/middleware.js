const jwt = require('jwt-simple')
const moment = require('moment')
const config = require('../../config');
const roles = require('./roles');
let mongoose = require('mongoose');
const Users = mongoose.model('Users');

exports.ensureAuthenticated = function(...allowed) {
 return (req, res, next) => {
    if(!req.headers.authorization) {
      return res.status(403).send({message: "Tu petición no tiene cabecera de autorización"});
    }
    var token = req.headers.authorization.split(" ")[1];
    
    console.log("verificando token " + token);
    var payload = jwt.decode(token, config.SECRET_TOKEN);
    if(payload.exp <= moment().unix()) {
       console.log("xxxxx Toquen expirado xxxxxxxxx");
       return res.status(401).send({message: "El token ha expirado"});
    }
    var query = { "token": token, "status" : "enable"};
    const isAllowed = role => allowed.indexOf(role) > -1;
    Users.findOne((query),
     function(err, user) {
      if(err){
        return res.status(401).send({message: "Usuario no existe"});
      }
      else{
        if(user){
          //console.log(isAllowed(user.role))
          if(!isAllowed(user.role)){
            console.log("Usuario no permitido")
            return res.status(401).send({message: "Usuario no permitido"});
          }else{
            req.user = payload.sub;
            next();
          }
        } else {
          console.log("usuario no existe")
          return res.status(401).send({message: "Usuario no existe"});
        }
      }
    });
  }

}


exports.ensureAuthenticatedForRemote = function(...allowed) {
 return (req, res, next) => {
    if(!req.headers.authorization) {
      return res.status(403).send({message: "Tu petición no tiene cabecera de autorización"});
    }
    var token = req.headers.authorization.split(" ")[1];
    
    console.log("verificando token" + token);
    var payload = jwt.decode(token, config.SECRET_TOKEN);
    var query = { "token": token, "status" : "enable"};
    const isAllowed = role => allowed.indexOf(role) > -1;
    Users.findOne((query),
     function(err, user) {
      if(err){
        return res.status(401).send({message: "Usuario no existe"});
      }
      else{
        if(user){
          //console.log(isAllowed(user.role))
          if(!isAllowed(user.role)){
            console.log("Usuario no permitido")
            return res.status(401).send({message: "Usuario no permitido"});
          }else{
            req.user = payload.sub;
            next();
          }
        } else {
          return res.status(401).send({message: "Usuario no existe"});
        }
      }
    });
  }

}
