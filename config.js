// ===== Einstellungen fürs Quiz =====
window.QUIZ_CONFIG = {
  // Titel, der überall angezeigt wird
  title: "Weihnachts-Tablequiz",

  // Höchstzahl an Tischen (es zählen nur Tische, die wirklich mitspielen)
  tables: 40,

  // PIN für die Quizmaster-Seite (host.html)
  hostPin: "2412",

  // Interner Raum-Name für die Live-Verbindung.
  // Ändern = alle Geräte landen in einem neuen, leeren Quiz.
  room: "tablequiz-holunder24-xmas-b52f1c9c",

  // Öffentliche MQTT-Server für die Live-Verbindung (kostenlos, ohne Account).
  // Es werden ALLE gleichzeitig genutzt – fällt einer aus oder ist im WLAN gesperrt, laufen die anderen weiter.
  // shiftr.io läuft über den normalen Web-Port 443 und kommt meist auch durch Firmen-WLANs.
  brokers: [
    { url: "wss://public.cloud.shiftr.io", username: "public", password: "public" },
    { url: "wss://broker.emqx.io:8084/mqtt" },
    { url: "wss://broker.hivemq.com:8884/mqtt" }
  ]
};
