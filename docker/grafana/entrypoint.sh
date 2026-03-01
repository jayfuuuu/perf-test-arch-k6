#!/bin/sh
mkdir -p /var/lib/grafana/dashboards
sed 's/\${DS_K6}/k6/g' /tmp/k6_grafana.json > /var/lib/grafana/dashboards/k6.json
exec /run.sh
