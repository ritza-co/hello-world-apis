const express = require('express');
const app = express();

const customers = {
  'cust-1': { id: 'cust-1', name: 'Alice Smith', email: 'alice@example.com' },
  'cust-2': { id: 'cust-2', name: 'Bob Jones',   email: 'bob@example.com'  },
};

app.get('/customers/:id', (req, res) => {
  const customer = customers[req.params.id];
  customer ? res.json(customer) : res.status(404).json({ error: 'Not found' });
});

app.listen(4002, () => console.log('Customers API on :4002'));
