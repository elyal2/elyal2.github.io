---
id: organizacion-sanitaria-analisis-causa-raiz-remediacion
lang: en
title: AI-based root cause analysis and remediation of firewall incidents
cliente_display: Healthcare organisation
cliente_publico: false
sector: Salud
tecnologia:
- Fortinet
- Beats
- Elasticsearch
- AWX
- Grafana
tipo_proyecto: Plataforma
importe_label: Platform
anio: 2025
practica: Data Apps
problema: Operamos a ciegas y las incidencias nos pillan
familia: Observabilidad y AIOps
engagement: Proyecto
briefing: A healthcare organisation implemented an AI-assisted process to detect and
  correlate previously unclassified firewall errors with recent configuration changes
  and official vendor documentation. Firewall logs and configuration files are indexed
  for analysis, enabling the AI to identify root causes and recommend remediation
  options, while Grafana provides strategic visualisation.
---

## Context and business challenge

A healthcare organisation needed to detect, correlate and enrich firewall errors, putting them in context with the vendor's up-to-date official documentation.

## Solution

- The Fortinet firewall sends its logs to Elasticsearch through Beats.
- AWX sends the configuration files to Elasticsearch whenever changes are made.
- A process analyses the logs and, when it finds unclassified errors, checks whether the configuration has been modified.
- If it has, the process puts the incident in context with the vendor's official information and sends the AI both a window of logs and the configuration files.
- Grafana is used as the strategic visualisation layer.

## Value delivered

- For unclassified errors where the configuration has changed, the AI uses a set of defined parameters to report the root cause and suggest remediation options and their impact.
