---
id: empresa-utilities-integracion-multicloud-entre-aws
lang: en
title: Multicloud integration between AWS and Azure with Confluent
cliente_display: Utility company
cliente_publico: false
sector: Energía y Utilities
tecnologia:
- Confluent
- Confluent Cloud
- Confluent Replicator
- Apache Kafka
- AWS
- Amazon S3
- Microsoft Azure
- Azure Blob Storage
tipo_proyecto: Plataforma
importe_label: Platform
anio: 2025
partner:
- Microsoft
- AWS
practica: Data Apps
familia: Tiempo real y arquitecturas de eventos
engagement: Proyecto
briefing: A utility company with applications across AWS and Azure needed to keep
  data close to the applications consuming it, reducing latency and connectivity risks.
  Confluent provides the multicloud integration layer, ingesting data from Amazon
  S3 into Confluent and delivering it to Azure Blob Storage, while Confluent Replicator
  synchronizes data across cloud and on-premises Kafka environments.
---

## Context and business challenge

A utility company with applications on AWS and Azure needed to keep information close to the applications that use it, to reduce latency and connection risks.

## Solution

The solution uses Confluent as the multicloud integrator between AWS and Azure.

- An Amazon S3 Source connector collects the application data in AWS and brings it into Confluent, and an Azure Blob Storage Sink connector delivers it to the target applications in Azure.
- Confluent Replicator replicates data from one Confluent Cloud cluster to another, and from an on-premises Apache Kafka cluster to Confluent Cloud. In both cases, a Connect worker links Replicator to the source cluster.

## Value delivered
