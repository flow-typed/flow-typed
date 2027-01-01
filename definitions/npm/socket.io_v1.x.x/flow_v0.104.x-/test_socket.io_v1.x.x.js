import socketIO from 'socket.io';
import {Server, IncomingMessage} from 'http';

let app: Server = require('http').createServer();
let io = socketIO();

io = socketIO(app, {path: '/socket.oi', pingInterval: 50});
io = socketIO(app);
io = socketIO(4000);
io = socketIO('5060');

let message: IncomingMessage = new IncomingMessage();
io.checkRequest(message, (err, success) => {
  if(err){throw err;}
})

let isClient: boolean = io.serveClient();
io.serveClient(false);

// $FlowExpectedError
io.serveClient('false');

let path: string = io.path();
io.path('/some/path');

// $FlowExpectedError
let path: boolean = io.path();

let adapter = io.adapter();
io.adapter('adapter')

let origins: string = io.origins();
io.origins('*:*');

// $FlowExpectedError
io.origins({origin: '*;*'});

io = socketIO();
io.attach(app);
io.attach(5000);

io.listen(app);
io.listen(5000);

io.bind(app);

let oi = io.onconnection(app);
let namespace = io.of('/space');

// $FlowExpectedError
namespace = io.of(app);

io.close(() => {});

namespace = io.on('connection', (socket) => {});
namespace = io.on('disconnect', () => {});

// $FlowExpectedError
namespace = io.on(42);

namespace = io.to('alpha');
namespace = io.in('beta');

namespace = io.emit('connecting', {timeout: 30});
namespace = io.send({timeout: 30});
namespace = io.write({timeout: 30});

namespace = io.clients();
namespace = io.compress();

const space: SocketIO$Namespace = io.of('/space');
const emitted: SocketIO$Namespace = space.emit('testing', 1, {timeout: 30});
space.emit('testing');
space.to('alpha').emit('testing', 1).send('hello');

// $FlowExpectedError[incompatible-type]
const notANumber: number = space.emit('testing');

const onConnection = (socket: SocketIO$Socket) => {
  const emittedSocket: SocketIO$Socket = socket.emit('testing', 1, {timeout: 30});
  socket.emit('testing', 1);
  socket.emit('testing', 1, (reply: string) => {});
  socket.broadcast.to('alpha').emit('testing').send('hello');

  // $FlowExpectedError[incompatible-type]
  const notASocket: number = socket.emit('testing');
};
space.on('connection', onConnection);
