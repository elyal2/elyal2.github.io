---
id: operador-apuestas-migracion-procesos-ssis-spark
lang: en
title: Migrating SSIS processes to Spark for a betting operator
cliente_display: Betting operator
cliente_publico: false
sector: Juego y Apuestas
tecnologia:
- Microsoft Azure
- Databricks
- Apache Spark
- SQL Server
- SQL Server Integration Services
- Azure Blob Storage
- Power BI
- Microsoft Dynamics 365
- Playtech BGT Sports
- BGT
tipo_proyecto: Plataforma
importe_label: Platform
anio: 2025
partner:
- Microsoft
- Databricks
practica: Ingeniería y visualización
problema: Mi plataforma de datos es cara, lenta y vieja
familia: Modernización de plataforma de datos
engagement: Proyecto
briefing: A sports betting operator migrated its legacy on-premises SQL Server, SSIS
  and AAS environment to Microsoft Azure using Databricks. SSIS workloads were modernized
  to Spark, with data ingested into a medallion architecture, stored in Delta tables
  on Azure Blob Storage and exposed through Power BI Service. The migration improved
  flexibility, scalability and data-load performance while reducing capital expenditure.
---

## Context and business challenge

A betting operator ran the entire environment of its sports betting business on legacy on-premises infrastructure with SQL Server, SSIS and AAS. It needed to migrate that whole environment to the cloud.

## Solution

Logicalis worked with the client to migrate the entire legacy system of the sports betting business to a cloud environment in Microsoft Azure, managed with Databricks. The SSIS processes were migrated to Spark.

It was the first project migrated to the corporate Databricks architecture, ahead of the launch of a new client initiative.

**Solution architecture**

- Databricks, with its medallion layer, loads and ingests data from BGT, Playtech BGT Sports and Microsoft Dynamics 365.
- From Databricks, the data is stored in Delta tables in Azure Blob Storage.
- From Databricks, the data is published to Power BI Service for business users.

## Value delivered

- Greater flexibility
- Greater scalability
- Better data load performance
- Lower capex
