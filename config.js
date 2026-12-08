// TomoMiru 設定ファイル
// Firebase コンソールで「ウェブアプリを追加」したときに表示される firebaseConfig の中身をここに貼り付けてください。
// （この値は公開されても問題ない種類のものです）
window.TOMOMIRU_CONFIG = {
  firebase: {
    apiKey: "AIzaSyCeM-bvyh61gyBNcR3TtfY4VDjsDCOVnKs",
    authDomain: "tomomiru8000000.firebaseapp.com",
    databaseURL: "https://tomomiru8000000-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "tomomiru8000000",
    storageBucket: "tomomiru8000000.firebasestorage.app",
    messagingSenderId: "717640921151",
    appId: "1:717640921151:web:0ab525facc5a659fc5488a"
  },
  // ワイプ映像の接続に使うサーバー（通常はこのままでOK）
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" },
    { urls: "stun:stun1.l.google.com:19302" }
  ]
};
