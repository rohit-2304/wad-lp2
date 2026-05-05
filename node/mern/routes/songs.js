const express = require("express");

const router = express.Router();

const song = require("../models/songModel");

router.get("/insert", async (req, res) => {
    await song.insertSongs();
    res.send("Inserted");
});

router.get("/songs", async (req, res) => {
    const data = await song.getAllSongs();
    const count = await song.countSongs();
    res.send({ count, data });
});

router.get("/director/:name", async (req,res) => {
    const data = await song.getSongByDirector(req.params.name);
})