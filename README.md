# Production-Ready MERN Stack with Docker, NGINX & SSL

This repository implements a full MERN stack with production-grade Docker, NGINX (reverse proxy), and optional SSL via Let's Encrypt.

## Project Structure

```
mern-docker-production/
├── client/                    # React Frontend (CRA)
├── server/                    # Express Backend (MongoDB)
├── nginx/                     # NGINX Production Reverse Proxy
├── docker-compose.yml         # Development stack
├── docker-compose.prod.yml    # Production stack with SSL
├── .env.example               # Environment template
├── .gitignore
└── README.md
```

## Local Development

1. Copy env: `cp .env.example .env`
2. Start with Docker: `docker-compose up --build`
   - Frontend: `http://localhost`
   - Backend API: `http://localhost:5001/api`
   - MongoDB: `localhost:27017`

Alternatively, run CRA locally for faster iteration:

```
cd client
npm install
npm start
```

## Production Deployment (VPS)

1. Install Docker & Compose (see guide).
2. Set `.env` with production values.
3. Start: `docker-compose -f docker-compose.prod.yml up -d --build`
4. Obtain SSL certs via Certbot and mount `/etc/letsencrypt` into NGINX.

## Useful Commands

- `docker-compose ps` – list services
- `docker-compose logs -f <service>` – follow logs
- `docker-compose restart <service>` – restart service
- `docker-compose down -v` – stop and remove volumes
- `docker stats` – resource usage

## Notes

- Update `nginx/default.conf` with your real domain before production.
- `client/Dockerfile` builds static files and serves via NGINX.
- `server/Dockerfile` runs Express with a health check on `/health`.
- MongoDB data persists in Docker volumes (`mongo_data*`).