const express = require("express");
const router = express.Router();

const { EnvoyerEmail, AfficherDemandeTransmettre, AfficherDemandeValide } = require("../Controller/mail.controller");
const verifyRole = require("../middlewares/veriferRole")
const verifyToken = require("../middlewares/verifyToken")
const upload = require("../middlewares/uploads");

router.post("/envoyer", verifyToken, verifyRole, upload.array("fichier"), EnvoyerEmail);
router.get("/demande/valide", AfficherDemandeValide)
router.get("/transmettre", AfficherDemandeTransmettre);

module.exports = router;