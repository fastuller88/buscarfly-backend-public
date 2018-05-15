var mongoose = require('mongoose');
mongoose.Promise = global.Promise;

//mongoose.connect('mongodb://localhost/lomodeboaDB');
//conexion produccion
//mongoose.connect('mongodb://127.0.0.1:27017/transport_example');

if (process.env.NODE_ENV === 'production') {
    mongoose.connect('mongodb://127.0.0.1:27017/transport_example');
} else {
    mongoose.connect('mongodb://localhost/lomodeboaDB');
}


var db = mongoose.connection;
db.on('error', console.error.bind(console, 'Error en la conexion de la base de datos:'));
db.once('open', function callback () {
  console.log("bd escuchando");
});