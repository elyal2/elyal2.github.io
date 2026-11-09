---
id: empresa-telecomunicaciones-instalacion-elasticsearch-kibana-analisis
lang: en
title: Installing Elasticsearch and Kibana for data analysis
cliente_display: Telecommunications company
cliente_publico: false
sector: Telecomunicaciones
tecnologia:
- Elasticsearch
- Kibana
- Apache Kafka
- Red Hat OpenShift
tipo_proyecto: Plataforma
importe_label: Platform
anio: 2025
practica: Data Apps
familia: Observabilidad y AIOps
engagement: Proyecto
briefing: A telecommunications company deployed an optimised Elasticsearch and Kibana
  platform on Red Hat OpenShift to maximise insight from source data while minimising
  licensing requirements. The automated, operator-based architecture supports scaling,
  enriches data through ingest pipelines, and integrates metrics and logs from two
  Apache Kafka deployments into dedicated Elasticsearch indices. Custom Kibana dashboards
  provide centralised visibility into the resulting data.
---

## Context and business challenge

A telecommunications company needed to deploy an Elasticsearch and Kibana platform on an optimised architecture, maximising the value extracted from its source data with the smallest possible number of licences.

## Solution

Logicalis deployed Elasticsearch and Kibana on Red Hat OpenShift. The solution includes:

- A flexible, automated architecture based on operators with scaling capability.
- Ingest pipelines that enrich the source data to make it easier to index and use afterwards.
- Custom dashboards in Kibana.

The data arrives from two Apache Kafka deployments, also on OpenShift. The metrics and logs topics from each deployment go to two Elasticsearch indices, one for metrics and one for logs, and both indices feed the Kibana dashboards.

## Value delivered
