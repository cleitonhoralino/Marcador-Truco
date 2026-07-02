const express = require("express");
const router = express.Router();

const Partida = require("../models/Partida");


// Criar partida
router.post("/", async (req, res) => {
    try {

        const partida = await Partida.create(req.body);

        res.status(201).json(partida);

    } catch (erro) {

        res.status(500).json({
            erro: erro.message
        });

    }
});


// Listar partidas
router.get("/", async (req, res) => {
    try {

        const partidas = await Partida.find();

        res.json(partidas);

    } catch (erro) {

        res.status(500).json({
            erro: erro.message
        });

    }
});


// Adicionar ponto para dupla A
router.put("/:id/pontoA", async (req, res) => {
    try {

        const partida = await Partida.findByIdAndUpdate(
            req.params.id,
            {
                $inc: {
                    pontosA: 1
                }
            },
            {
                new: true
            }
        );

        res.json(partida);

    } catch (erro) {

        res.status(500).json({
            erro: erro.message
        });

    }
});


// Adicionar ponto para dupla B
router.put("/:id/pontoB", async (req, res) => {
    try {

        const partida = await Partida.findByIdAndUpdate(
            req.params.id,
            {
                $inc: {
                    pontosB: 1
                }
            },
            {
                new: true
            }
        );

        res.json(partida);

    } catch (erro) {

        res.status(500).json({
            erro: erro.message
        });

    }
});


// Resetar partida
router.put("/:id/reset", async (req, res) => {
    try {

        const partida = await Partida.findByIdAndUpdate(
            req.params.id,
            {
                pontosA: 0,
                pontosB: 0,
                status: "andamento"
            },
            {
                new: true
            }
        );

        res.json(partida);

    } catch (erro) {

        res.status(500).json({
            erro: erro.message
        });

    }
});

// excluir partida do histórico
router.delete("/:id", async (req, res) => {

    try {

        await Partida.findByIdAndDelete(req.params.id);

        res.json({
            mensagem: "Partida excluída!"
        });


    } catch (erro) {

        res.status(500).json({
            erro: erro.message
        });

    }

});


module.exports = router;