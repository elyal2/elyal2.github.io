---
id: empresa-hotelera-estudio-competitivo-precios-habitaciones
lang: en
title: Real-time competitive study of room prices
cliente_display: Hotel company
cliente_publico: false
sector: Turismo y Hostelería
tecnologia:
- Confluent
tipo_proyecto: Plataforma
importe_label: Platform
anio: 2025
practica: Data Apps
familia: Tiempo real y arquitecturas de eventos
engagement: Proyecto
briefing: A hotel company implemented a real-time competitive room-rate intelligence
  solution using Confluent to ingest data from relational databases, APIs, and NoSQL
  sources. Microservices enrich and analyze the streams, while downstream applications
  consume the results directly or access extended history through a continuously updated
  NoSQL database.
---

## Context and business challenge

A hotel company needed to compare its room prices with its competitors' prices in real time.

## Solution

The solution is built on Confluent, which listens to different data sources in real time: relational databases (RDBMS), APIs and NoSQL databases.

- Several microservices consume the data from Confluent, carry out enrichment and data analysis operations, and publish the resulting information back to Confluent.
- From Confluent, a NoSQL database is updated in real time for the applications that need more than 7 days of historical data.
- Other applications consume the information directly from Confluent.

## Value delivered
