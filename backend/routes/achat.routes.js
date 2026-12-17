const express = require("express");
const router = express.Router();

const { AjouterAchat, AfficherAchat } = require("../Controller/achat.controller");
const verifyRole = require("../middlewares/veriferRole")
const verifyToken = require("../middlewares/verifyToken")
router.post("/achat", verifyToken, verifyRole, AjouterAchat);
router.get("/achat", AfficherAchat);

module.exports = router;