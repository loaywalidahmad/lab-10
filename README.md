# Lab 10 · Course Management API

This lab runs the Express and MongoDB Course API with Docker Compose and checks the API on GitHub Actions before Railway deploys it.

## Run with Docker Compose

Run these commands from the repository root with Docker Desktop running.

```powershell
docker compose up --build --wait --wait-timeout 90
docker compose ps
docker compose logs server
curl.exe -i http://localhost:5001/api/health
curl.exe http://localhost:5001/api/courses
```

The API listens on container port **5000**, mapped to **5001** on the host. Compose waits for MongoDB to answer a ping before starting the API, then waits for the API health endpoint. MongoDB data is stored in the `mongo-data` named volume. Run `docker compose down` to stop the services.

The course API exposes `GET /api/courses`, `POST /api/courses`, and `GET`, `PUT`, and `DELETE` on `/api/courses/:id`.

## Run the health test

```powershell
npm ci
npm test
```

The test checks that `GET /api/health` returns HTTP 200 and `{"status":"ok"}`. It starts Express on a temporary port and works without MongoDB. The GitHub Actions workflow runs this test on pushes and pull requests targeting `main`.

To run the full API outside Docker, copy `.env.example` to `.env`, set `MONGO_URI` to your MongoDB connection string, and run `npm start`.

## Deploy on Railway

1. In Railway, add a MongoDB service and a service linked to this repository's `main` branch. The API service builds from the root `Dockerfile`.
2. Add `MONGO_URI` to the API service using a reference to MongoDB's private connection URL. For a MongoDB service named `MongoDB`, use `${{MongoDB.MONGO_URL}}` if the template lists that variable as its private URL. Set the API service's healthcheck path to `/api/health`.
3. Enable **Wait for CI** under the API service's GitHub source settings. Railway skips a deployment when a GitHub Actions workflow fails.
4. Generate a public domain for the API service and open its `/api/health` URL. Add the resulting HTTPS URL to the report.

[Railway GitHub autodeploys](https://docs.railway.com/deployments/github-autodeploys) · [Railway healthchecks](https://docs.railway.com/deployments/healthchecks)
