const express = require("express");
const router = express.Router();

const verifyToken = require("../middlewares/verifyToken");

router.get("/profile", verifyToken, (req, res) => {
    const user = req.user;
    res.json({
        message: "User profile retrieved successfully",
        user: {
            id: user.id,
            Nom: user.nom,
            Prenom: user.prenom,
            role: user.role,
            email: user.email,
        },
    });
});

module.exports = router;