const jwt = require('jwt-simple')
const moment = require('moment')
const config = require('../../config')


exports.ensureAuthenticated = function(req, res, next) {
  if(!req.headers.authorization) {
    return res
      .status(403)
      .send({message: "Tu petición no tiene cabecera de autorización"});
  }

  var token = req.headers.authorization.split(" ")[1];
  var payload = jwt.decode(token, config.SECRET_TOKEN);

  if(payload.exp <= moment().unix()) {
     return res
      .status(401)
        .send({message: "El token ha expirado"});
  }

  req.user = payload.sub;
  next();
}


exports.ensureAuthenticatedAdmin = function(req, res, next) {

  const user = req.params.user
  if(!req.headers.authorization) {
    return res
      .status(403)
      .send({message: "Tu petición no tiene cabecera de autorización"});
  }

  var token = req.headers.authorization.split(" ")[1];
  var payload = jwt.decode(token, config.SECRET_TOKEN);

  if(payload.exp <= moment().unix()) {
     return res
      .status(401)
        .send({message: "El token ha expirado"});
  }

  var query = { _id: user};

  Usuario.findOne((query),
   function(err, user) {
    if(user.role.indexOf("admin") < 0 )
      return res.status(401).send({message: "Usuario no permitido"});
    else{
      req.user = payload.sub;
      next()
    }
  });

;
}