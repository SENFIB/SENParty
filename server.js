const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

const rooms = {};

function fmt(s) {
  s = Math.floor(Number(s) || 0);
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  const mm = String(m).padStart(2, '0'), ss = String(sec).padStart(2, '0');
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

function currentState(r) {
  const st = r.state;
  return {
    time: st.paused ? st.time : st.time + (Date.now() - st.at) / 1000,
    paused: st.paused
  };
}

io.on('connection', (socket) => {
  const R = () => rooms[socket.data.room];

  socket.on('join', ({ room, name }) => {
    room = String(room || '').slice(0, 30);
    name = String(name || 'ناشناس').slice(0, 20);
    if (!room) return;
    socket.data.room = room;
    socket.data.name = name;
    socket.join(room);
    if (!rooms[room]) {
      rooms[room] = { users: {}, media: null, state: { time: 0, paused: true, at: Date.now() } };
    }
    const r = rooms[room];
    r.users[socket.id] = name;
    socket.emit('joined', { id: socket.id, users: r.users, media: r.media });
    io.to(room).emit('users', r.users);
    socket.to(room).emit('log', { text: `👋 ${name} وارد شد` });
  });

  socket.on('set-media', (m) => {
    const r = R();
    if (!r || !m) return;
    const stream = m.mode === 'stream';
    r.media = {
      mode: stream ? 'stream' : 'sync',
      kind: m.kind === 'url' ? 'url' : 'file',
      name: String(m.name || '').slice(0, 200),
      url: m.kind === 'url' ? String(m.url || '').slice(0, 1000) : null,
      duration: Number(m.duration) || 0,
      byName: socket.data.name,
      streamerId: stream ? socket.id : null
    };
    r.state = { time: 0, paused: true, at: Date.now() };
    socket.to(socket.data.room).emit('media', r.media);
    const text = stream
      ? `📡 ${socket.data.name} پخش زنده «${r.media.name}» را شروع کرد`
      : `📁 ${socket.data.name} «${r.media.name}» را انتخاب کرد`;
    io.to(socket.data.room).emit('log', { text });
  });

  socket.on('get-state', () => {
    const r = R();
    if (r) socket.emit('state', currentState(r));
  });

  socket.on('control', ({ action, time }) => {
    const r = R();
    if (!r || !r.media) return;
    time = Number(time) || 0;
    const room = socket.data.room;
    const name = socket.data.name;
    let text;
    if (action === 'play') {
      r.state = { time, paused: false, at: Date.now() };
      text = `▶️ ${name} پخش را شروع کرد`;
    } else if (action === 'pause') {
      r.state = { time, paused: true, at: Date.now() };
      text = `⏸ ${name} پخش را استپ کرد`;
    } else if (action === 'seek') {
      r.state = { time, paused: r.state.paused, at: Date.now() };
      text = `⏩ ${name} رفت به ${fmt(time)}`;
    } else return;

    if (r.media.mode === 'sync') {
      socket.to(room).emit('control', { action, time });
    } else if (r.media.streamerId !== socket.id) {
      io.to(r.media.streamerId).emit('control', { action, time });
    }
    io.to(room).emit('log', { text, toast: true });
  });

  socket.on('tick', (t) => {
    const r = R();
    if (!r || !r.media || r.media.streamerId !== socket.id) return;
    socket.to(socket.data.room).emit('tick', {
      time: Number(t.time) || 0,
      duration: Number(t.duration) || 0,
      paused: !!t.paused
    });
  });

  socket.on('signal', ({ to, data }) => {
    io.to(to).emit('signal', { from: socket.id, data });
  });

  socket.on('chat', (text) => {
    if (!socket.data.room) return;
    io.to(socket.data.room).emit('chat', {
      name: socket.data.name,
      text: String(text).slice(0, 500)
    });
  });

  socket.on('disconnect', () => {
    const room = socket.data.room;
    const r = rooms[room];
    if (!r) return;
    delete r.users[socket.id];
    if (r.media && r.media.streamerId === socket.id) {
      r.media = null;
      io.to(room).emit('media', null);
    }
    io.to(room).emit('users', r.users);
    io.to(room).emit('log', { text: `🚪 ${socket.data.name} خارج شد` });
    if (!Object.keys(r.users).length) delete rooms[room];
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log('SENParty running on ' + PORT));
