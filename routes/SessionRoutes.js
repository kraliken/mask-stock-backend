const express = require("express");
const router = express.Router();
const sessionController = require("../controllers/SessionController")

router.post("/", sessionController.checkingSession);

router.post("/logout", sessionController.deleteSession);



module.exports = router;