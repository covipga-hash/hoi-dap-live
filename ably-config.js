// Ably SUBSCRIBE-ONLY key cho bản GitHub Pages của Hỏi Đáp (public by design).
// Chỉ có quyền Subscribe — không publish được, không quản lý được key.
// Key publish chỉ nằm trong .env trên VM (server.js).
// Cách điền: thay chuỗi bên dưới,
// hoặc truyền qua URL: ?ablyKey=<key>&ablyChannel=hoi-dap-cong-nghe-game
window.ABLY_CONFIG = {
  key: 'GVuKBw.5gGXcQ:5tf4w_SIH9ryNVSGOF4w0oY0VW3Ew-WSDC2vsYxmdC0',
  channel: 'hoi-dap-cong-nghe-game'
};
