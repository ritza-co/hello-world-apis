const express = require('express');
const app = express();

const orders = [
  { id: 'ord-1', customerId: 'cust-1', amount: 42.50 },
  { id: 'ord-2', customerId: 'cust-2', amount: 18.00 },
  { id: 'ord-3', customerId: 'cust-1', amount: 95.20 },
];

app.get('/orders', (req, res) => res.json(orders));
app.get('/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  order ? res.json(order) : res.status(404).json({ error: 'Not found' });
});

app.listen(4001, () => console.log('Orders API on :4001'));
