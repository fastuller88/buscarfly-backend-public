var app = require('./app');
var port = process.env.PORT || 3000;
var https	 = require('https');
var fs		 = require('fs');
app.listen(port);
/*
var credentials = {
	key: fs.readFileSync("./ssl/mitierra.key", 'utf8'), //la clave SSL, que es el primer archivo que generamos ;)
	cert: fs.readFileSync("./ssl/mitierra.cert", 'utf8') //el certificado
};

var httpsServer = https.createServer(credentials, app);
httpsServer.listen(3000);
*/
console.log('Escuchando por el puerto: ' + port);
