---
id: empresa-hotelera-optimizacion-acceso-base-datos
lang: en
title: Optimising database access between Oracle OCI and Azure
cliente_display: Hotel company
cliente_publico: false
sector: Turismo y Hostelería
tecnologia:
- Confluent
- Apache Kafka
- Oracle Database
- Oracle Cloud Infrastructure
- MongoDB
- Red Hat OpenShift
- Microsoft Azure
tipo_proyecto: Plataforma
importe_label: Platform
anio: 2025
practica: Data Apps
problema: Mi plataforma de datos es cara, lenta y vieja
familia: Tiempo real y arquitecturas de eventos
briefing: A hotel company modernized its cross-cloud data architecture by replicating
  Oracle OCI data into MongoDB on Azure using Confluent, enabling applications running
  on Red Hat OpenShift to read locally. The approach began with a pilot focused on
  a read-intensive workload and established a scalable cloud data model to decouple
  applications from Oracle, reduce cross-cloud traffic, and optimize the source database
  footprint.
---

## Context and business challenge

A hotel company ran its applications in Azure, but they read their data from an Oracle database in Oracle OCI, which generated traffic between the two clouds. The company needed to:

- Bring the data closer to the applications so that read processes run locally in Azure, reducing traffic between clouds.
- Reduce OCPU requirements in Oracle OCI and, with them, cloud costs.
- Start decoupling the applications from Oracle.

## Solution

The architecture uses Confluent (Apache Kafka) to move data from the Oracle database in Oracle OCI into MongoDB in Azure. MongoDB acts as a cache, and the applications, on Red Hat OpenShift in Azure, read from it.

- Quick win: identification of a particularly read-heavy application or process to decouple from Oracle.
- Assessment of whether MongoDB is the ideal data repository to use as a cache.
- Implementation of the improvement as a pilot.
- Extension of the model to the remaining applications and definition of the data model held in the cloud.

## Value delivered

- The cloud data model makes it possible to fully optimise the application architecture and minimise Oracle Cloud costs.
