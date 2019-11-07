var express = require('express');
var app = express();
/////////////////////////////////////////////
// process.env.NODE_ENV = 'production';
process.env.NODE_ENV = 'dev';
////////////////////////////////////////////
var db = require('./db');
var cors = require('cors');
const fileUpload = require('express-fileupload');


require('./api/models/users/lomodeboaUserModel');
require('./api/models/admin/lomodeboaAffiliatesModel');
require('./api/models/admin/lomodeboaPaymentsModel');
require('./api/models/admin/lomodeboaTourServicesModel');
require('./api/models/config/lomodeboaSettingsModel');
require('./api/models/booking/lomodeboaBookingModel');
require('./api/models/admin/lomodeboaSalesModel');
require('./api/models/admin/lomodeboaPayoutsModel');
require('./api/models/trips/lomodeboaTripsModel');

bodyParser = require('body-parser');
//app.use(bodyParser.json());
//app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json({limit: '10mb', extended: true}));
app.use(bodyParser.urlencoded({limit: '10mb', extended: true}))

app.use(fileUpload({
  limits: { fileSize: 50 * 1024 * 1024 },
}));

app.use(function(req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", 
  	"Access-Control-Allow-Headers Origin, Authorization, X-Requested-With, Content-Type, Accept, X-Auth-Token, X-CSRF-TOKEN");
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
  res.header("Access-Control-Allow-Credentials", true);
  next();
});



var routesUser = require('./api/routes/users/lomodeboaUserListRoutes');
var routesAdmin = require('./api/routes/admin/lomodeboaAdminRoutes');


routesUser(app);
routesAdmin(app);


//app.use(authenticate);

module.exports = app;


