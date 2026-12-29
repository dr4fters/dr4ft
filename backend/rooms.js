const rooms = {};

// Close expired games every minute
setInterval(() => {
  const now = Date.now();
  Object.values(rooms)
    .forEach((game) => {
      if (game.expires < now) {
        game.kill("game over");
      }
    });
}, 60 * 1000);

// Tick down pick timers every second
setInterval(() => {
  Object.values(rooms)
    .forEach(({round, players}) => {
      if (round < 1) {
        return;
      }
      players.forEach((player) => {
        if (player.time && !--player.time)
          player.handleTimeout();
      });
    });
}, 1000);

module.exports = {
  add: (roomId, room) => rooms[roomId] = room,
  get: roomId => rooms[roomId],
  delete: (roomId) => delete rooms[roomId],
  getAll: () => Object.values(rooms)
};
