---
id: corporacion-infraestructuras-centro-excelencia-data-analytics
lang: en
title: Data & Analytics Centre of Excellence for an infrastructure corporation
cliente_display: Infrastructure corporation
cliente_publico: false
sector: Logística y Transporte
tecnologia:
- Microsoft Azure
- Azure Data Factory
- Power BI
- Azure Data Lake
- Azure DevOps
- Azure Key Vault
- SQL Server
- Databricks
- SAP
- Jira
- Excel
tipo_proyecto: Transversal
importe_label: Cross-cutting
anio: 2025
partner:
- Microsoft
practica: Servicios gestionados y CoE
familia: Business Intelligence y planificación
engagement: Servicio gestionado
briefing: Logicalis provides a Data & Analytics Centre of Excellence for an infrastructure
  corporation, supporting the full lifecycle of new data assets and enhancements to
  existing ones. The service covers requirements gathering, solution design, estimation,
  prioritisation, implementation, testing, documentation, deployment planning and
  client validation. The Azure-based platform integrates ERP, ITSM and other data
  sources through Azure Data Factory, Azure Data Lake, SQL Server, Databricks and
  Power BI.
---

## Context and business challenge

An infrastructure corporation needed a service to handle every action required to build new information assets and evolve the existing ones.

The source data comes from its ERP (SAP, Excel and TXT), its ITSM tool (Jira) and other sources, such as databases and Excel.

## Solution

Logicalis delivers this service as a Data & Analytics Centre of Excellence and carries out the following tasks:

- Gathering the functional requirements for each solution or enhancement.
- Recommending the most suitable option to meet the need.
- Delivering the effort estimate (in hours or person-days) and the delivery date.
- Receiving the client's approval or rejection and its prioritisation.
- Taking part in prioritisation meetings, if the client requires it.
- Adjusting the date after prioritisation.
- Implementing the solution and running unit tests.
- Documenting the solution and the tests carried out.
- Preparing a deployment plan, if considered necessary.
- Handling the client's validation or rejection.

These activities cover building both the ingestion processes based on Azure Data Factory and the dashboards and reports based on Power BI.

**Architecture on Azure**

- Data from these sources lands in Azure Data Lake as source files, where Azure Data Factory picks it up.
- Azure Data Factory feeds a three-year history of processed data, also in Azure Data Lake, and SQL Server, with Azure Key Vault on both connections.
- In SQL Server, the data flows from ODS to STG and then to DW.
- Power BI connects to SQL Server.
- The platform also includes Azure DevOps and Databricks.

**Volume of hours**

- 5,280 hours in the third of three annual periods, with no figure for the first two.

## Value delivered
