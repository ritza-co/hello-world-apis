# hello-world-apis

Two tiny Express services used as the starting point for the Orbital quickstart.

- `orders-api` on port `4001` — returns a list of orders, each with a `customerId`
- `customers-api` on port `4002` — returns customer details by ID

The orders service has no knowledge of customers, and vice versa. The quickstart adds Orbital on top so a single query can return orders enriched with customer names.

## Run

```bash
docker compose up -d --build
curl http://localhost:4001/orders
curl http://localhost:4002/customers/cust-1
```

## Branches

- `main` — the two APIs only, ready to follow the quickstart
- `with-orbital` — the completed integration for reference

Follow the [Orbital quickstart](https://orbitalhq.com/docs/quickstart) to add the federation layer.
