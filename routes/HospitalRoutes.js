const express = require("express");
const router = express.Router();
const HospitalController = require("../controllers/HospitalController");


router.get("/", HospitalController.getHospitals);

router.post("/", HospitalController.insertHospital)



module.exports = router;