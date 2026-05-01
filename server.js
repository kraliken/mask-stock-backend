require('dotenv').config()
const express = require('express')
const cors = require('cors')
const app = express()
const port = process.env.PORT || 5000

const createBillingoClient = require('@codingsans/billingo-client').createBillingoClient;

const client = createBillingoClient({
  apiKey: process.env.BILLINGO_API_KEY,
});

//import routes
const userRoute = require('./routes/UserRoutes')
const hospitalRoute = require('./routes/HospitalRoutes')
const orderRoute = require('./routes/OrderRoutes')
const loginRoute = require('./routes/LoginRoutes')
const registrationRoute = require('./routes/RegistrationRoutes')
const stockRoute = require('./routes/StockRoutes')
const sessionRoute = require('./routes/SessionRoutes')

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.json({ name: 'Mask Stock API', version: '1.0.0', status: 'ok' })
})

app.use('/users', userRoute)
app.use('/hospitals', hospitalRoute)
app.use('/orders', orderRoute)
app.use('/login', loginRoute)
app.use('/registration', registrationRoute)
app.use('/stock', stockRoute)
app.use('/sessions', sessionRoute)



//mongoose setup
const mongoose = require('mongoose');
mongoose.connect(process.env.MONGODB_URI);
const db = mongoose.connection


// ne haragudj Tünde, h ezt csak így belehányom ide, de nagyon fogytán az idő :)
app.post("/urls", async (req, res) => {
  try {
    const response = await client.documents.get(req.body.id)
    const publicUrl = await client.documents.publicUrl(req.body.id)
    res.json({
      url: publicUrl,
      invoice: { invoice_number: response.invoice_number }
    })
  } catch (error) {
    res.status(500).json({ error })
  }
})


app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`)
})
