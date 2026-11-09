---
id: operador-telecomunicaciones-correlacion-alarmas-sistemas-comunicacione
lang: en
title: Correlating systems and communications alarms at a telco
cliente_display: Telecommunications operator
cliente_publico: false
sector: Telecomunicaciones
tecnologia:
- Microsoft Azure
- Azure Functions
- Azure Data Explorer
- Azure Storage
- OBM
tipo_proyecto: Plataforma
importe_label: Platform
anio: 2025
partner:
- Microsoft
practica: Data Science e IA
problema: Operamos a ciegas y las incidencias nos pillan
familia: Observabilidad y AIOps
engagement: Proyecto
briefing: A telecommunications operator implemented a process using Azure Functions
  and Azure Data Explorer to correlate systems and communications alarms from two
  separate streams. The solution automates alarm collection and processing, then provides
  dashboards that reveal relationships between incidents, support root-cause analysis,
  and enable earlier application-level alerts.
---

## Context and business challenge

A telecommunications operator needed to uncover possible relationships between two types of incident, systems incidents and communications incidents, across its two alarm streams.

## Solution

A process has been developed with Azure Functions and Azure Data Explorer that analyses the data from both alarm streams.

- Function 1 collects the alarms and adds them to the Storage Account from a pending-alarms directory.
- Function 2 generates a trigger towards the OBM pending-alarms directory, where the corresponding processing takes place.

With the data in Azure Data Explorer, a dashboard is generated to visualise it with Data Explorer's own tooling.

## Value delivered

- The process makes it possible to uncover meaningful connections between systems data and communications data, and to understand how the two relate.
- Insights linking both alarm streams make it possible to tackle root causes and raise early alerts at application level.
