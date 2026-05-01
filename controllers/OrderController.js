const OrderService = require("../services/OrderService");
const StockService = require("../services/StockService");
const createBillingoClient = require('@codingsans/billingo-client').createBillingoClient;

const client = createBillingoClient({
   apiKey: process.env.BILLINGO_API_KEY,
});

async function getOrders(req, res) {


   try {
      const orders = await OrderService.getOrders();
      if (!orders) {
         res.status(404).json("There are no orders")
      }
      res.json(orders);
   } catch (error) {
      res.status(500).json({ error: error })
   }
}

async function insertOrder(req, res) {
   const date = new Date(req.body.date)
   const dueDate = new Date(new Date(req.body.date).setDate(date.getDate() + 15))

   try {
      const partner = await client.partners.get(req.body.hospitalPartnerId)
      const isHungarian = partner.address.country_code === 'HU'

      const productId = isHungarian
         ? Number(process.env.BILLINGO_PRODUCT_HU)
         : Number(process.env.BILLINGO_PRODUCT_EU)

      const invoicePayload = {
         partner_id:       req.body.hospitalPartnerId,
         block_id:         Number(process.env.BILLINGO_BLOCK_ID),
         type:             'invoice',
         fulfillment_date: date.toISOString().slice(0, 10),
         due_date:         dueDate.toISOString().slice(0, 10),
         payment_method:   'aruhitel',
         language:         'hu',
         currency:         'HUF',
         paid:             false,
         items: [
            {
               product_id: productId,
               quantity:   Number(req.body.quantity),
            }
         ]
      }

      const billingoResponse = await client.documents.create(invoicePayload)
      const order = await OrderService.insertOrder({ ...req.body, invoiceId: billingoResponse.id })
      if (!order) {
         return res.status(404).json('Order could not be saved')
      }

      const actualQuantity = await StockService.getStockQuantity()
      await StockService.setStockQuantity(Number(actualQuantity[0].quantity) - Number(req.body.quantity))

      res.send(order)
   } catch (error) {
      res.status(500).json({
         message: error.message,
         billingoError: error.response?.data
      })
   }
}


exports.getOrders = getOrders;
exports.insertOrder = insertOrder;