Apply in this order inside namespace `kitchen`:

```bash
kubectl -n kitchen apply -f monitoring/prometheus/prometheus-configmap.yaml
kubectl -n kitchen apply -f monitoring/prometheus/prometheus.yaml
kubectl -n kitchen apply -f monitoring/grafana/grafana-datasource.yaml
kubectl -n kitchen apply -f monitoring/grafana/grafana-deployment.yaml
```
