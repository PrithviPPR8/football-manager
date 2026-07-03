const express = require("express");

const { 
    getPlayers, 
    addPlayer, 
    deletePlayer,
    updatePlayer,
} = require("../controllers/playerController");

const router = express.Router();

router.get("/players", getPlayers);
router.post("/players", addPlayer);
router.delete("/players/:id", deletePlayer);
router.put("/players/:id", updatePlayer);

module.exports = router;