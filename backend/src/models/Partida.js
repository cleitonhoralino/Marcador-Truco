const mongoose = require("mongoose");

const partidaSchema = new mongoose.Schema({

    duplaA: {
        type: String,
        required: true
    },

    duplaB: {
        type: String,
        required: true
    },

    pontosA: {
        type: Number,
        default: 0
    },

    pontosB: {
        type: Number,
        default: 0
    },

    status: {
        type: String,
        default: "andamento"
    },

    criadoEm: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("Partida", partidaSchema);