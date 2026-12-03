self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(self.clients.openWindow('https://b23.tv/K4yq0SL'));
});
