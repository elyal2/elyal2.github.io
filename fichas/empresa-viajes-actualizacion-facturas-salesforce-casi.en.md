---
id: empresa-viajes-actualizacion-facturas-salesforce-casi
lang: en
title: Near-real-time invoice updates in Salesforce
cliente_display: Travel company
cliente_publico: false
sector: Turismo y Hostelería
tecnologia:
- Confluent
- Kafka Connect
- Salesforce
tipo_proyecto: Plataforma
importe_label: Platform
anio: 2025
practica: Data Apps
familia: Tiempo real y arquitecturas de eventos
engagement: Proyecto
briefing: A travel company implemented near-real-time billing synchronization with
  Salesforce. Kafka CDC Connect captures changes from the relational database, routes
  them through Confluent, and distributes updates bidirectionally to microservices,
  Salesforce, and other applications, enabling timely invoice updates.
---

## Context and business challenge

A travel company needed to update its billing in Salesforce in real time.

## Solution

**Billing**

- Kafka CDC Connect captures the changes in the relational database (RDBMS) and sends them to Confluent.
- Confluent exchanges data in both directions with the microservices.
- From Confluent, the changes reach Salesforce and other applications.

## Value delivered

- Invoices are updated in Salesforce in near real time.
