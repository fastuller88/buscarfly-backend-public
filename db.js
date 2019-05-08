var mongoose = require('mongoose');
mongoose.Promise = global.Promise;
let connection = null;
if(process.env.NODE_ENV === 'production')
	connection = mongoose.connect('mongodb://127.0.0.1:27017/transport_example', {useNewUrlParser: true});
else
	connection = mongoose.connect('mongodb://localhost/buscarflyDB', {useNewUrlParser: true});
var db = mongoose.connection;

db.on('error', console.error.bind(console, 'Error en la conexion de la base de datos:'));
db.once('open', function callback () {
  console.log("bd escuchando en modo " + (process.env.NODE_ENV));
});