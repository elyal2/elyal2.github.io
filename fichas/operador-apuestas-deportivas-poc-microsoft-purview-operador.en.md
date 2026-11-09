---
id: operador-apuestas-deportivas-poc-microsoft-purview-operador
lang: en
title: Microsoft Purview PoC for a sports betting operator
cliente_display: Sports betting operator
cliente_publico: false
sector: Juego y Apuestas
tecnologia:
- Microsoft Purview
- Microsoft Azure
- SQL Server
- Azure Data Factory
- Azure Blob Storage
- Power BI
- Snowflake
tipo_proyecto: MVP/PoC
importe_label: MVP/PoC
anio: 2025
partner:
- Microsoft
- Snowflake
practica: Gobierno del dato
problema: No me fío de mis datos y el regulador aprieta
familia: Gobierno del dato, seguridad y compliance
engagement: Assessment
briefing: A sports betting operator assessed Microsoft Purview’s ability to connect
  to, scan, and build lineage across SQL Server, Data Factory, Blob Storage, Power
  BI, and Snowflake. The assessment validated metadata ingestion and documented lineage
  capabilities, achieving lineage for Data Factory processes and separately for Snowflake
  and Power BI. End-to-end automated lineage was largely feasible, with limitations
  related to Snowflake’s role as a source for Power BI reports.
---

## Context and business challenge

A sports betting operator needed to assess Microsoft Purview's capabilities for connecting to, scanning and building lineage for the data held in 5 data sources: SQL Server, Data Factory, Blob Storage, Power BI and Snowflake.

## Solution

For each of the 5 sources, the metadata was imported and Microsoft Purview's ability to trace the lineage of the selected objects was documented.

- Initial assessment of the source systems.
- Testing of the connectors and of their suitability for importing metadata.
- Feasibility analysis of automatic end-to-end lineage.

## Value delivered

- Lineage was achieved for the Data Factory processes, and for Snowflake and Power BI separately.
- Automatic end-to-end lineage was limited only by the state of Snowflake at the time (a table or view used as the source of a Power BI report).
