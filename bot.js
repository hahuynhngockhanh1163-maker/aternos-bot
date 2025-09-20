// bot.js
const mineflayer = require('mineflayer')

const BOT_NAME = 'AFK_Bot'           // đổi tên bot nếu muốn
const HOST = 'minecraftsinhto-MQmj.aternos.me'
const PORT = 19484
const CHAT_INTERVAL_MS = 5 * 60 * 1000 // 5 phút
const JUMP_INTERVAL_MS = 60 * 1000     // 60s

function createBot() {
  const bot = mineflayer.createBot({
    host: HOST,
    port: PORT,
    username: BOT_NAME
  })

  bot.on('login', () => {
    console.log(`✅ [${new Date().toLocaleTimeString()}] Bot "${BOT_NAME}" đã login vào ${HOST}:${PORT}`)
  })

  bot.on('spawn', () => {
    console.log('➡️ Bot đã spawn trong world — bắt đầu hành vi AFK')
    startKeepAlive(bot)
    startPeriodicChat(bot)
  })

  bot.on('kicked', reason => {
    console.log('⚠️ Bị kick khỏi server:', reason)
  })

  bot.on('error', err => {
    console.log('❌ Lỗi bot:', err && err.message ? err.message : err)
  })

  bot.on('end', () => {
    console.log('🔄 Kết nối bị đóng — sẽ thử kết nối lại sau 5s')
    // đợi 5s rồi khởi tạo lại bot
    setTimeout(createBot, 5000)
  })

  return bot
}

let keepAliveInterval = null
function startKeepAlive(bot) {
  if (keepAliveInterval) clearInterval(keepAliveInterval)
  keepAliveInterval = setInterval(() => {
    try {
      bot.setControlState('jump', true)
      setTimeout(() => bot.setControlState('jump', false), 1000)
    } catch (e) {}
  }, JUMP_INTERVAL_MS)
}

let chatInterval = null
function startPeriodicChat(bot) {
  if (chatInterval) clearInterval(chatInterval)
  try { bot.chat('Bot vẫn đang online (AFK).') } catch (e) {}
  chatInterval = setInterval(() => {
    try { bot.chat('Bot vẫn đang online (AFK).') } catch (e) {}
  }, CHAT_INTERVAL_MS)
}

// start
createBot()
