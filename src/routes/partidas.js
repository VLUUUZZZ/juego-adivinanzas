const express = require("express");
const partidas = require("../data");

const router = express.Router();

const generarId = () =>
    partidas.length > 0 ? Math.max(...partidas.map((p) => p.id)) + 1 : 1;

const generarNumeroSecreto = () => Math.floor(Math.random() * 10) + 1;

// 1. Registrar una nueva partida
router.post("/", (req, res) => {
    const { jugador } = req.body || {};

    if (typeof jugador !== "string" || jugador.trim() === "") {
        return res.status(400).json({ mensaje: "El campo 'jugador' es obligatorio" });
    }

    const partida = {
        id: generarId(),
        jugador: jugador.trim(),
        numeroSecreto: generarNumeroSecreto(),
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    };

    partidas.push(partida);
    res.status(201).json(partida);
});

// 2. Consultar partidas
router.get("/", (req, res) => {
    res.json(partidas);
});

// 3. Adivinar número
router.post("/:id/adivinar", (req, res) => {
    const id = Number(req.params.id);
    const partida = partidas.find((p) => p.id === id);

    if (!partida) {
        return res.status(404).json({ mensaje: "Partida no encontrada" });
    }

    if (partida.estado === "FINALIZADA") {
        return res.status(400).json({ mensaje: "La partida ya está finalizada, no se puede seguir jugando" });
    }

    const { numero } = req.body || {};

    if (!Number.isInteger(numero) || numero < 1 || numero > 10) {
        return res.status(400).json({ mensaje: "El campo 'numero' debe ser un entero entre 1 y 10" });
    }

    partida.intentos++;

    if (numero < partida.numeroSecreto) {
        return res.json({ mensaje: "El número secreto es mayor", intentos: partida.intentos });
    }

    if (numero > partida.numeroSecreto) {
        return res.json({ mensaje: "El número secreto es menor", intentos: partida.intentos });
    }

    partida.estado = "FINALIZADA";
    partida.ganado = true;
    res.json({ mensaje: "¡Correcto! Adivinaste el número secreto", partida });
});

module.exports = router;
