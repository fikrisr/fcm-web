importScripts("https://www.gstatic.com/firebasejs/8.7.1/firebase-app.js");
importScripts("https://www.gstatic.com/firebasejs/8.7.1/firebase-messaging.js");

// use env
firebase.initializeApp({
  apiKey: "test",
  authDomain: "test",
  projectId: "test",
  storageBucket: "test",
  messagingSenderId: "test",
  appId: "test",
  measurementId: "test",
});

const messaging = firebase.messaging();

// Background message handler
messaging.setBackgroundMessageHandler(function (payload) {
  const title = payload.notification.title;
  const options = {
    body: payload.notification.body,
    icon: "/icon.png",
  };

  return self.registration.showNotification(title, options);
});
