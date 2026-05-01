const express = require("express");
const router = express.Router();
const UserController = require("../controllers/UserController");


router.get("/", UserController.getUsers);

router.post("/", UserController.insertUser)

router.post("/update", UserController.updateUser)



module.exports = router;