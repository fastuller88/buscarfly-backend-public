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

  app.route('/lomodeboa/user')
    .post(lomodeboaUserListController.crear_usuario);    
    
};