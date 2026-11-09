---
id: organizacion-sector-educativo-arquitectura-lakehouse-databricks-organi
lang: en
title: Databricks lakehouse architecture for an education organisation
cliente_display: Education sector organisation
cliente_publico: false
sector: Educación
tecnologia:
- Databricks
- Microsoft Azure
- Azure Data Factory
- Azure Data Lake Storage Gen2
- Azure Key Vault
- PostgreSQL
- Power BI
- Azure Monitor
- Microsoft Entra ID
- Excel
tipo_proyecto: Plataforma
importe_label: Platform
anio: 2025
partner:
- Microsoft
- Databricks
practica: Gobierno del dato
problema: Mi plataforma de datos es cara, lenta y vieja
familia: Modernización de plataforma de datos
engagement: Proyecto
briefing: An education sector organisation implemented a standardised cloud lakehouse
  architecture to unify data ingestion, processing and analytics across the organisation.
  The solution uses layered data storage, Databricks-based transformations orchestrated
  by Data Factory, PostgreSQL for the business layer, and Power BI and Excel for reporting
  and consumption.
---

## Context and business challenge

An education sector organisation wanted to implement a new reference data architecture in the cloud, using a new, uniform technology stack across the whole organisation. The architecture also had to cover the operational side, that is, the transactional systems that serve as the data sources feeding it.

## Solution

Logicalis designed and implemented a lakehouse data architecture that supports data ingestion and processing. The Azure services set out in the Databricks-based reference architecture were deployed on the organisation's existing Azure tenant.

In the architecture, data from the sources (REST API, a database and TXT files) and TXT files from users land in the Landing layer of Azure Data Lake Storage Gen2, which also holds the Bronze and Silver layers. Databricks, as the ingestion engine, loads the Bronze, Silver, Gold and Business layers. The Business layer sits in PostgreSQL and feeds Power BI and, via ODBC, users' Excel workbooks. Azure Monitor, Microsoft Entra ID and Key Vault are integrated with Databricks.

**Phase 0**

The following resources were deployed in the first stage:

- Key Vault, for secrets management.
- Storage Account Gen2, as a data lake to store data in different layers.
- Data Factory, for data ingestion and transformation.
- PostgreSQL database, as the final layer that Power BI connects to.
- Power BI, where a 3-page report with charts and statistics was developed.

**Phase 1**

- A star schema was developed with Landing, Bronze, Silver and Gold layers for data processing.
- Databricks was deployed to transform the data using notebooks, instead of the Data Factory Data Flows used in phase 0.
- In this phase, Data Factory always orchestrates the execution of the Databricks notebooks.
- The dashboard from the initial phase was updated.

## Value delivered
