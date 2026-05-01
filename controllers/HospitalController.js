const HospitalService = require("../services/HospitalService");
const createBillingoClient = require('@codingsans/billingo-client').createBillingoClient;

const client = createBillingoClient({
    apiKey: '8672d6ae-cd21-11eb-91cd-0adb4fd9a356',
    // apiKey: '69003300-ce7a-11eb-8dae-065a61000a6e',
  });

async function getHospitals (req, res) {
    try {
        const hospitals = await HospitalService.getHospitals();
        if(!hospitals){
           res.status(404).json("There are no hospitals")
        }
        res.send(hospitals);
      } catch (error) {
         res.status(500).json({error: error})
      }
}

async function insertHospital (req, res) {
    try {
        const billingoResponse = await client.partners.create(req.body);
       // const response = await new Hospital({...hospitalData, partner_id: billingoResponse.id}).save();
        const hospital = await HospitalService.insertHospital({...req.body, partner_id: billingoResponse.id})
        if(!hospital){
           res.status(404).json("There are no hospitals")
        }
        res.send(hospital);
      } catch (error) {
         res.status(500).json({error: error})
      }
}


exports.getHospitals = getHospitals;
exports.insertHospital = insertHospital;