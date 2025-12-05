# Architecture – Initial Notes

- `backend/services/device-registry` – Go microservice (in-memory list for now)
- `dashboard/web` – Next.js dashboard that will later call the Go API
- Future:
  - MQTT bridge
  - storage adapters
  - alert engine
