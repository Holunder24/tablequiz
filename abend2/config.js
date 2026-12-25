// ===== Einstellungen fürs Familienquiz – 2. Abend =====
window.QUIZ_CONFIG = {
  title: "Familienquiz – 2. Abend",
  tables: 40,
  hostPin: "2412",
  // eigener Raum – unabhängig von den anderen Quizzen
  room: "tablequiz-holunder24-abend2-37f76694",
  brokers: [
    { url: "wss://public.cloud.shiftr.io", username: "public", password: "public" },
    { url: "wss://broker.emqx.io:8084/mqtt" },
    { url: "wss://broker.hivemq.com:8884/mqtt" }
  ]
};
