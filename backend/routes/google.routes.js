const express = require("express");
const router = express.Router();

const { GoogleLogin, GoogleCallback, GetEmails } = require("../Controller/Oauth.controller");
const verifyRole = require("../middlewares/veriferRole")
const verifyToken = require("../middlewares/verifyToken")

router.get("/google/login", verifyToken, verifyRole, GoogleLogin);
router.get("/google/callback", GoogleCallback);
router.get("/google/email", verifyToken, GetEmails);

module.exports = router;