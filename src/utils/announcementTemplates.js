const { PRIMARY } = require('./colors');

const templates = {
  event: {
    title: '🎉 Event BWK Community',
    description: 'Yuk ikutan event seru bersama BWK Community!',
    footer: 'BWK COMMUNITY',
    color: PRIMARY
  },
  maintenance: {
    title: '🛠️ Maintenance Notice',
    description: 'Server akan undergo maintenance sebentar. Mohon maaf atas ketidaknyamanan.',
    footer: 'BWK COMMUNITY',
    color: PRIMARY
  },
  welcome: {
    title: '🌿 Welcome to BWK Community',
    description: 'Selamat datang di komunitas kami! Semoga betah dan jangan lupa ikut aktif.',
    footer: 'BWK COMMUNITY',
    color: PRIMARY
  },
  update: {
    title: '📢 Server Update',
    description: 'Ada update penting yang perlu diketahui oleh semua member.',
    footer: 'BWK COMMUNITY',
    color: PRIMARY
  }
};

module.exports = { templates };