importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-messaging-compat.js');

firebase.initializeApp({
    apiKey: "AIzaSyDWQBTrvvxCL5Qd23iSMTQlWkaPKZgjhqw",
    authDomain: "trading-dapp-d5aa4.firebaseapp.com",
    projectId: "trading-dapp-d5aa4",
    storageBucket: "trading-dapp-d5aa4.firebasestorage.app",
    messagingSenderId: "690266747119",
    appId: "1:690266747119:web:0f22d45fbee53ee3c3eb1a"
});

firebase.messaging();
