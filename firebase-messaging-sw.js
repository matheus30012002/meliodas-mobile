importScripts('https://www.gstatic.com/firebasejs/11.10.0/firebase-app-compat.js','https://www.gstatic.com/firebasejs/11.10.0/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:"AIzaSyDx7_s3tXTKU8p8I1KGf3Y_J4yURV5x-ks",authDomain:"meliodas-mobile.firebaseapp.com",projectId:"meliodas-mobile",storageBucket:"meliodas-mobile.firebasestorage.app",messagingSenderId:"958461964011",appId:"1:958461964011:web:1ad48a2f32958f51a3d8ae",databaseURL:"https://meliodas-mobile-default-rtdb.firebaseio.com"});
firebase.messaging().onBackgroundMessage(p=>self.registration.showNotification(p.data.title,{body:p.data.body,tag:p.data.event}));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow('./'));});
