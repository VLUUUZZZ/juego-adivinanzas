const express = require("express");
const partidasRouter = require("./routes/partidas");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/partidas", partidasRouter);

app.use((req, res) => {
    res.status(404).json({ mensaje: "Ruta no encontrada" });
});

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
