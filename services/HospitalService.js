const Hospital = require("../models/Hospital");

async function  getHospitals () {
    try {
        const allHospitals = await  Hospital.find()
        return allHospitals;
    } catch (error) {
        console.error(`Could not fetch hospitals ${error}`)
    }
}

async function  insertHospital (hospital) {
    try {

        const newHospital = new Hospital(hospital)
        const res = await newHospital.save();
        return res
    } catch (error) {
        console.error(`Could not insert hospital ${error}`)
    }
}

exports.getHospitals = getHospitals;
exports.insertHospital = insertHospital;