var app = require('./app');
var port = 3000;
var https	 = require('https');
var fs		 = require('fs');
const server = app.listen(port);

const io = require('socket.io')(server, {
    log: false,
    agent: false,
    // origins: 'https://www.tururuta.com, https://tururuta.com',
    transports: ['websocket', 'polling', 'flashsocket'] // Fix CORS error!
});

io.origins('*:*')

io.sockets.on('connection', function(socket) {
  socket.on('disconnect', function () {
  	console.log("++++++++++++++++++++ a user disconnect con socket id: "+socket.id);
  });
   console.log("++++++++++++++++++++ a user connected con socket id: "+socket.id);
    socket.on('room', function(room) {
    	console.log("******************** user connected in room (tour) " +room)
        socket.join(room);
		    socket.on('SEND_MESSAGE', function(data) {
		    	console.log("--------------------- asiento "+data.number);
		   	io.sockets.in(room).emit('MESSAGE', data);
		   	//socket.broadcast.to(room).emit('MESSAGE', data);
		    });
    });
});

/*
var credentials = {
	key: fs.readFileSync("./ssl/mitierra.key", 'utf8'), //la clave SSL, que es el primer archivo que generamos ;)
	cert: fs.readFileSync("./ssl/mitierra.cert", 'utf8') //el certificado
};

var httpsServer = https.createServer(credentials, app);
httpsServer.listen(3000);
*/
console.log('Escuchando por el puerto: ' + port);
