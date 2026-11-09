---
id: empresa-telecomunicaciones-instalacion-elasticsearch-kibana-analisis
lang: es
title: Instalación de Elasticsearch y Kibana para el análisis de datos
cliente_display: Empresa de telecomunicaciones
cliente_publico: false
sector: Telecomunicaciones
tecnologia:
- Elasticsearch
- Kibana
- Apache Kafka
- Red Hat OpenShift
tipo_proyecto: Plataforma
importe_label: Plataforma
anio: 2025
practica: Data Apps
familia: Observabilidad y AIOps
engagement: Proyecto
briefing: Logicalis desplegó una plataforma flexible y automatizada de Elasticsearch
  y Kibana sobre Red Hat OpenShift, optimizada para extraer valor de los datos con
  el menor número posible de licencias. La solución integra pipelines de ingesta que
  enriquecen métricas y logs procedentes de Apache Kafka, los indexa en Elasticsearch
  y los presenta mediante dashboards personalizados en Kibana, con capacidad de escalado
  mediante operadores.
---

## Contexto y reto de negocio

Una empresa de telecomunicaciones necesitaba desplegar una plataforma de Elasticsearch y Kibana sobre una arquitectura optimizada, para maximizar el valor extraído de los datos de origen con el menor número posible de licencias.

## Solución

Logicalis desplegó Elasticsearch y Kibana sobre Red Hat OpenShift. La solución incluye:

- Una arquitectura flexible y automatizada mediante operadores con capacidad de escalado.
- Pipelines de ingesta que enriquecen los datos de origen para facilitar su indexación y su explotación posterior.
- Dashboards personalizados en Kibana.

Los datos llegan desde dos despliegues de Apache Kafka, también sobre OpenShift. Los topics de métricas y de logs de cada uno van a dos índices de Elasticsearch, uno de métricas y otro de logs, y los dos índices alimentan los dashboards de Kibana.

## Valor entregado
