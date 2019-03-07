'use strict';

var middleware = require('../services/middleware');

module.exports = function(app) {
  var lomodeboaUserListController = require('../controllers/lomodeboaUserListController');

 //Reset Password with token
  app.route('/lomodeboa/user/auth/reset')
    .post(lomodeboaUserListController.reset_password_token)

 //Reset Password
  app.route('/lomodeboa/user/auth/reset_password/:email')
    .get(lomodeboaUserListController.reset_password)

 //Usuarios
  app.route('/lomodeboa/user/auth/:email/:password')
    .get(lomodeboaUserListController.verificar_usuario)

  app.route('/lomodeboa/user/auth/validar_email/:email')
    .get(lomodeboaUserListController.verificar_email_existe);

  app.route('/lomodeboa/user/auth/:email')
    .get(lomodeboaUserListController.verificar_usuario_email)

//verificar si ya existe el dominio
  app.route('/lomodeboa/user/auth/domain/name/:domain')
    .get(lomodeboaUserListController.isDomainTaked);

  app.route('/lomodeboa/user')
    .post(lomodeboaUserListController.crear_usuario);

//recuperar usuario por token
  app.route('/lomodeboa/user/token/:token')
    .get(lomodeboaUserListController.getUserByToken);
};