'use strict';
const roles = require('../../services/roles');
var middleware = require('../../services/middleware');

module.exports = function(app) {
  var lomodeboaUserListController = require('../../controllers/users/lomodeboaUserListController');

 //Reset Password with token
  app.route('/lomodeboa/user/auth/reset')
    .post(lomodeboaUserListController.reset_password_token)

 //Reset Password
  app.route('/lomodeboa/user/auth/reset_password/:email')
    .get(lomodeboaUserListController.reset_password)


   
};