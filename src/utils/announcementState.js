const pendingAnnouncements = new Map();

function setDraft(userId, data) {
  const existing = pendingAnnouncements.get(userId) || {};
  pendingAnnouncements.set(userId, { ...existing, ...data });
}

function getDraft(userId) {
  return pendingAnnouncements.get(userId) || {};
}

function clearDraft(userId) {
  pendingAnnouncements.delete(userId);
}

module.exports = { pendingAnnouncements, setDraft, getDraft, clearDraft };