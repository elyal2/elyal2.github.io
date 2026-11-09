---
id: empresa-utilities-descomposicion-back-end-monolitico
lang: en
title: Decomposing a monolithic back-end
cliente_display: Utility company
cliente_publico: false
sector: Energía y Utilities
tecnologia:
- Confluent
- Amazon SNS
tipo_proyecto: Plataforma
importe_label: Platform
anio: 2025
practica: Data Apps
problema: Mi plataforma de datos es cara, lenta y vieja
familia: Tiempo real y arquitecturas de eventos
engagement: Proyecto
briefing: A utility company needed to decompose a monolithic back-end that was difficult
  to scale, resource-intensive, and increasingly affected by duplicated information
  and risky application changes. Logicalis redesigned the data flow so SQL queries
  publish database information to an SNS topic, which distributes it to applications
  through a queue, reducing dependency on the monolith and enabling a more scalable
  architecture.
---

## Context and business challenge

A utility company had a monolithic back-end with complex logic and a general model that was hard to scale, and needed to decompose it.

- Changing the monolith risked affecting the applications.
- The analysis period was very tedious.
- With every new application, the monolith grew and duplicated information.
- It was a bottleneck, with high resource consumption.

## Solution

Logicalis decomposed the monolithic back-end.

- The monolith's SQL queries access its database and publish the data to an SNS Topic.
- The SNS Topic feeds the applications through a queue.

## Value delivered
