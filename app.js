const express = require("express");
const app = express();
const cors = require("cors");
const morgan = require("morgan");

// Middleware
app.use(express.json()); 
app.use(cors()); 
app.use(morgan("dev")); 

// Mensaje de prueba
app.get("/", (req, res) => {
  res.send("¡Bienvenido a la API RESTful!");
});

// Rutas
const ticketRoutes = require("./routes/ticket.routes");
const notificationRoutes = require("./routes/notification.routes");

app.use("/tickets", ticketRoutes);
app.use("/notifications", notificationRoutes);

// Middleware de manejo de errores global
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Ocurrió un error en el servidor" });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
