# hello-world-apis (with-orbital branch)

Completed reference of the [Orbital quickstart](https://orbitalhq.com/docs/quickstart). The two Express services from `main` are unchanged; this branch adds Orbital, Postgres for query history, and a Taxi project that links the two APIs by a shared `CustomerId` type.

## Run

Create a `.env` so Compose can mount Orbital's config dir as your user:

```bash
cp .env.example .env
echo "UID=$(id -u)" > .env && echo "GID=$(id -g)" >> .env
```

Then bring everything up:

```bash
docker compose up -d --build
```

Wait ~30 seconds for Orbital to start, then run the joined query:

```bash
curl -X POST http://localhost:9022/api/taxiql \
  -H "Content-Type: application/taxiql" \
  -H "Accept: application/json" \
  -d 'find { Order[] } as {
    id: OrderId
    amount: OrderAmount
    customerName: CustomerName
  }[]'
```

You should get three orders with their customer names attached, even though the orders service has no idea who the customers are.

## Layout

- `orders-api/`, `customers-api/` — unchanged from `main`
- `workspace/projects/hello-world/` — Taxi project: types, models, and service definitions
- `workspace/workspace.conf` — registers the project with Orbital
- `docker-compose.yml` — adds Postgres and Orbital alongside the two APIs

The full step-by-step explanation lives in the quickstart guide.
