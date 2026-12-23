// ===== Einstellungen fürs Familien-Quiz =====
window.QUIZ_CONFIG = {
  title: "Familien-Weihnachtsquiz",
  tables: 40,
  hostPin: "2412",
  // eigener Raum – unabhängig vom VHV-Quiz
  room: "tablequiz-holunder24-familie-ed178760",
  brokers: [
    { url: "wss://public.cloud.shiftr.io", username: "public", password: "public" },
    { url: "wss://broker.emqx.io:8084/mqtt" },
    { url: "wss://broker.hivemq.com:8884/mqtt" }
  ]
};
