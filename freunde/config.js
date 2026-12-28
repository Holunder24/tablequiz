// ===== Einstellungen fürs Freunde-Quiz =====
window.QUIZ_CONFIG = {
  title: "Freunde-Quiz",
  tables: 20,
  hostPin: "2412",
  // eigener Raum – unabhängig von den anderen Quizzen
  room: "tablequiz-holunder24-freunde-15838bd4",
  brokers: [
    { url: "wss://public.cloud.shiftr.io", username: "public", password: "public" },
    { url: "wss://broker.emqx.io:8084/mqtt" },
    { url: "wss://broker.hivemq.com:8884/mqtt" }
  ]
};
