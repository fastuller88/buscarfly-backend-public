'use strict';
module.exports = function(app) {
  var lomodeboaUserListControllers = require('../controllers/lomodeboaUserListController');

 //Reset Password
  app.route('/lomodeboa/usuario/reset_password/:email')
    .get(lomodeboaUserListControllers.reset_password) 

 //Usuarios
  app.route('/lomodeboa/auth/:email/:password')
    .get(lomodeboaUserListControllers.verificar_usuario)

  app.route('/lomodeboa/usuario/validar_email/:email')
    .get(lomodeboaUserListControllers.verificar_email_existe);

  app.route('/lomodeboa/usuario/:email')
    .get(lomodeboaUserListControllers.verificar_usuario_email)

  app.route('/lomodeboa/usuario')
    .post(lomodeboaUserListControllers.crear_usuario);    

   
};