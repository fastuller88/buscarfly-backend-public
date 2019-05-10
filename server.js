var app = require('./app');
var port = process.env.NODE_ENV === 'production' ? 3000 : 3001;
var https	 = require('https');
var fs		 = require('fs');
const server = app.listen(port);

const io = require('socket.io')(server, {
    log: false,
    agent: false,
    // origins: 'https://www.tururuta.com, https://tururuta.com',
    transports: ['websocket', 'polling'] // Fix CORS error!
});

io.origins('*:*')

io.sockets.on('connection', function(socket) {
  socket.on('disconnect', function () {
  	console.log("++++++++++++++++++++ a user disconnect con socket id: "+socket.id);
    socket.broadcast.emit('userDisconnect', {user: socket.id});
  });

  console.log("++++++++++++++++++++ a user connected con socket id: "+socket.id);
  io.emit('userJoin', {user: socket.id});

  socket.on('ROOM', function(room) {
  	  console.log("******************** user connected in room (tour) " +room)
      socket.join(room.toString());
      io.emit('USER_JOINED', {user: socket.id, room: room});
  });

  socket.on('SEND_MESSAGE', function(data) {
    if(data.seat){
      console.log(data)
      console.log("--------------------- asiento "+ data.seat.seat.number + "para el room " + data.room);
      io.in(data.room).emit('MESSAGE', data.seat.seat);    
    //socket.broadcast.to(room).emit('MESSAGE', data);
    }else{
      io.in(data.room).emit('MESSAGE', {});    
    }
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
