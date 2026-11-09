---
id: compania-gas-arquitectura-referencia-iot-aws
lang: en
title: IoT reference architecture on AWS for a gas company
cliente_display: Gas company
cliente_publico: false
sector: Energía y Utilities
tecnologia:
- AWS
- AWS IoT Core
- AWS IoT Analytics
- AWS IoT Events
- Amazon Kinesis
- Amazon Athena
- Amazon EMR
- AWS Glue
- AWS Lambda
- Amazon Managed Workflows for Apache Airflow
- Amazon API Gateway
- Amazon EC2
- Elastic Load Balancing
- AWS Systems Manager
- Amazon CloudWatch
- Metabase
- MQTT
- LoRaWAN
- NB-IoT
- Modbus TCP
- Python
- Node.js
tipo_proyecto: Plataforma
importe_label: Platform
anio: 2025
partner:
- AWS
practica: Ingeniería y visualización
problema: Mi plataforma de datos es cara, lenta y vieja
familia: Tiempo real y arquitecturas de eventos
engagement: Proyecto
briefing: Logicalis designed and implemented an AWS-based IoT reference architecture
  for a gas company, ingesting data from NB-IoT, LoRaWAN, MQTT and Modbus TCP-connected
  devices. The solution enables real-time analytics, asynchronous and synchronous
  data access, and notification workflows, while integrating device data with a multi-layer
  corporate data lake for broader analysis and consumption.
---

## Context and business challenge

A gas company needed an IoT reference architecture and several mechanisms to consume the data from its general IoT platform.

## Solution

Logicalis built the company's IoT reference architecture on AWS. AWS IoT Core receives data from NB-IoT, LoRaWAN and native MQTT devices and from measuring instruments connected over Modbus TCP. From there, data flows to IoT Analytics and to a data analytics platform with Staging, Bronze, Silver and Golden layers that also brings in corporate sources, and IoT rules trigger email or SMS notifications through AWS IoT Events.

**Data consumption mechanisms**

- Real-time processing and analysis of the data coming from the device data ingestion platform, using the interfaces exposed by the IoT Analytics service, and real-time data querying from that same platform.
- Asynchronous access to the messages that AWS IoT Core routes to Amazon Kinesis, and synchronous (on-demand) data querying from the device data ingestion platform. This mechanism uses the IoT Core, IoT Analytics and Kinesis APIs, exposed through the general API Gateway.
- Synchronous data querying from the data platform in the data lake. This mechanism uses SQL-like queries in Amazon Athena that Metabase turns into APIs. All the APIs are exposed in the general API Gateway.

## Value delivered
