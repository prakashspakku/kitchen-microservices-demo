# Kitchen Microservices Demo (2-Day DevOps Workshop)

**Analogy:** Code = Recipe • Docker = Takeout Box • Kubernetes = Restaurant Manager • Grafana = Manager's Dashboard

This repo is designed for a 2-day, industry-ready student workshop. It includes:
- 3-tier app: Web (Nginx), API (Node.js/Express), DB (MongoDB)
- Dockerfiles + Docker Compose
- GitHub Actions CI (Node 18/20 matrix, caching, linting, tests, artifacts for `dist/` & test reports)
- GitHub Actions CD to Kubernetes (requires `KUBECONFIG` secret), with Production approval gate
- Kubernetes manifests for web/api/mongo
- Prometheus scraping API metrics + Grafana dashboard

## Quickstart (Local via Docker Compose)
```bash
docker compose up --build
# Web:   http://localhost:8080
# API:   http://localhost:3000/hello
# Metrics: http://localhost:3000/metrics
```

## CI Setup (GitHub UI-first)
1. Push repo to GitHub
2. Go to **Actions** tab → confirm pipeline runs on push/PR

Artifacts:
- `dist/` from API build
- `api/test-results/` JUnit XML

## CD Setup (Kubernetes)
1. Prepare a multi-node cluster (e.g., Play With Kubernetes)
2. In GitHub → **Settings → Environments → New environment: production** → add required reviewers for manual approval
3. In GitHub → **Settings → Secrets and variables → Actions → New repository secret**
   - Name: **KUBECONFIG**
   - Value: paste kubeconfig content
4. Ensure GHCR images are **public** (or create imagePullSecret in the cluster)
5. Push to **main** → CD workflow will:
   - Build & push images to `ghcr.io/<OWNER>/kitchen-web:...` and `ghcr.io/<OWNER>/kitchen-api:...`
   - Wait for **Production** approval
   - Apply manifests and set image tags on the deployments

## Monitoring
- Prometheus scrapes API `/metrics`
- Grafana NodePort exposed → port-forward to view dashboard

```bash
kubectl -n kitchen port-forward svc/grafana 3000:3000
# http://localhost:3000  (admin/admin by default; demo only)
```

## Free, No-Install Platforms
- GitHub Codespaces / Gitpod (dev & Docker)
- Play With Kubernetes / Killercoda (K8s)
- GitHub Actions (CI/CD)
- Grafana Cloud (optional hosted Grafana)

---
**Note:** This is an instructional demo; tighten security for real deployments.
