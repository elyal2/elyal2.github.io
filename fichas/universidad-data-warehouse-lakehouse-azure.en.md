---
id: universidad-data-warehouse-lakehouse-azure
lang: en
title: From data warehouse to lakehouse on Azure Synapse for a university
cliente_display: University
cliente_publico: false
sector: Educación
tecnologia:
- Microsoft Azure
- Azure Synapse Analytics
- Databricks
- Azure Data Lake Storage Gen2
- Azure Data Factory
- Azure Machine Learning
- Power BI
- Azure DevOps
- Azure Key Vault
- Azure Purview
- Azure Monitor
- IBM Db2 Warehouse
- Salesforce
- Excel
tipo_proyecto: MVP/PoC
importe_label: MVP/PoC
anio: 2025
partner:
- Microsoft
- Databricks
practica: Ingeniería y visualización
problema: Mi plataforma de datos es cara, lenta y vieja
familia: Modernización de plataforma de datos
engagement: Assessment
briefing: Logicalis helped a university modernize its analytics environment by evolving
  from an IBM Db2 Warehouse model to a Microsoft Azure-based lakehouse centered on
  Azure Synapse Analytics. The solution integrates data from internal systems, Salesforce,
  and files through Databricks and Azure Data Lake Storage Gen2, with consumption
  via Power BI and Azure Machine Learning. It improves data quality, scalability,
  governance, and maintainability while unifying data integration, warehousing, analytics,
  business intelligence, and machine learning capabilities.
---

## Context and business challenge

The client, a university, had a heterogeneous mix of data products that it wanted to simplify, evolving its capabilities from a data warehouse paradigm based on IBM Db2 Warehouse to a corporate lakehouse based on Microsoft Azure Synapse. It also needed to resolve its quality issues.

## Solution

Logicalis supported the university in selecting the new analytics stack, based on Azure Synapse.

**Architecture of the new stack**

- Ingestion with Databricks from two internal systems, Salesforce and other sources (Excel and TXT files) into Azure Data Lake Storage Gen2.
- Databricks moves the data from the lake into Azure Synapse Analytics, which integrates Databricks, Data Factory and SQL, with STG (staging) and DW (data warehouse) schemas.
- Consumption through Power BI and Azure Machine Learning.
- The whole platform sits in a DEV/PRO subscription, alongside Azure DevOps, Azure Monitor, Azure Key Vault and Azure Purview.

## Value delivered

- The new stack enables the university to resolve its quality issues and gives it an efficient, modern and easy-to-maintain analytical data platform.
- As a centralised repository, the lakehouse gives the organisation more power by combining data lake and data warehouse capabilities.
- Azure Synapse Analytics brings together data integration, enterprise data warehousing and big data analytics, and improves the university's data access experience.
- It allows data to be queried at scale and in different ways, with serverless or dedicated options.
- It offers a unified experience to ingest, explore, prepare, transform, manage and serve data, to meet immediate business intelligence and machine learning needs.
