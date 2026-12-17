const verifyRole = (req, res, next) => {
    if (req.user.role !== "Responsable") {
        return res.status(403).json({ message: "Accès refusé" });
    }
    next();
};
module.exports = verifyRole;
