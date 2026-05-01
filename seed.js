require('dotenv').config()
const mongoose = require('mongoose')
const { createBillingoClient } = require('@codingsans/billingo-client')
const Hospital = require('./models/Hospital')
const Stock = require('./models/Stock')

const client = createBillingoClient({ apiKey: process.env.BILLINGO_API_KEY })

const hospitals = [
  { name: 'Pécsi Irgalmasrendi Kórház',                                                         address: { country_code: 'HU', address: 'Irgalmasok útja 1',         city: 'Pécs',        post_code: '7621' } },
  { name: 'Miskolci Semmelweis Ignác Egészségügyi Központ és Egyetemi Oktatókórház',             address: { country_code: 'HU', address: 'Csabai kapu 9-11',          city: 'Miskolc',     post_code: '3526' } },
  { name: 'Szent Pantaleon Kórház Kht.',                                                         address: { country_code: 'HU', address: 'Korányi Frigyes u. 4-6',    city: 'Dunaújváros', post_code: '2400' } },
  { name: 'Markhot Ferenc Oktatókórház és Rendelőintézet',                                       address: { country_code: 'HU', address: 'Széchenyi út 27-29',        city: 'Eger',        post_code: '3300' } },
  { name: 'Fővárosi Önkormányzat Heim Pál Gyermekkórház',                                       address: { country_code: 'HU', address: 'Üllői út 86',               city: 'Budapest',    post_code: '1089' } },
  { name: 'Helios Hospital Berlin-Buch',                                                         address: { country_code: 'DE', address: 'Schwanebecker Chaussee 50', city: 'Berlin',      post_code: '13125' } },
  { name: 'University Hospital Duesseldorf',                                                     address: { country_code: 'DE', address: 'Moorenstraße 5',            city: 'Düsseldorf',  post_code: '40225' } },
  { name: 'University Hospital of Ludwig Maximilian University of Munich',                       address: { country_code: 'DE', address: 'Marchioninistraße 15',      city: 'München',     post_code: '81377' } },
  { name: 'Rigas Austrumu Kliniskas Universitates Slimnica',                                     address: { country_code: 'LV', address: 'Hipokrāta iela 2',          city: 'Rīga',        post_code: 'LV-1038' } },
  { name: 'Karolinska University Hospital',                                                      address: { country_code: 'SE', address: 'Eugeniavägen 3',            city: 'Stockholm',   post_code: '171 76' } },
]

async function createBillingoPartner(hospital) {
  const payload = {
    name: hospital.name,
    address: {
      country_code: hospital.address.country_code,
      post_code:    hospital.address.post_code,
      city:         hospital.address.city,
      address:      hospital.address.address,
    },
    taxcode: '',
  }
  const partner = await client.partners.create(payload)
  return partner.id
}

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI)
  console.log('Connected to MongoDB')

  await Hospital.deleteMany({})
  console.log('Cleared hospitals')

  const toInsert = []
  for (const hospital of hospitals) {
    process.stdout.write(`  Creating Billingo partner: ${hospital.name} ... `)
    const partner_id = await createBillingoPartner(hospital)
    console.log(`partner_id=${partner_id}`)
    toInsert.push({ ...hospital, partner_id })
  }

  const inserted = await Hospital.insertMany(toInsert)
  console.log(`\nInserted ${inserted.length} hospitals into MongoDB`)

  const STOCK_ID = '60ca721235421806f030da97'
  await Stock.deleteMany({})
  await Stock.create({ _id: new mongoose.Types.ObjectId(STOCK_ID), quantity: 10000 })
  console.log(`Stock created with _id ${STOCK_ID}, quantity: 10000`)

  await mongoose.disconnect()
  console.log('Done.')
}

seed().catch(err => { console.error(err); process.exit(1) })
