---
id: empresa-sector-energetico-solucion-power-bi-azure
lang: en
title: Power BI solution on Azure for an energy sector company
cliente_display: Energy sector company
cliente_publico: false
sector: Energía y Utilities
tecnologia:
- Microsoft Azure
- Power BI
- PostgreSQL
- Azure Data Factory
- Azure SQL
- Azure ExpressRoute
tipo_proyecto: Plataforma
importe_label: Platform
anio: 2025
partner:
- Microsoft
practica: Ingeniería y visualización
problema: Mi plataforma de datos es cara, lenta y vieja
familia: Business Intelligence y planificación
engagement: Proyecto
briefing: An energy-sector company integrated its on-premises PostgreSQL data with
  an Azure SaaS environment to enhance ERP reporting through Power BI. A replicated
  database in Azure, connected via VPN or ExpressRoute, feeds Azure SQL through Azure
  Data Factory without affecting business operations. The resulting dashboards improve
  data visualisation and support decision-making across key business areas.
---

## Context and business challenge

An energy sector company needed to integrate its dashboards into an Azure SaaS environment so that it could use the advanced capabilities of Power BI.

Its source data was held in an on-premises PostgreSQL database, and business operations had to remain unaffected.

## Solution

- Implementation of a Microsoft Azure-based solution that maintains a replica of the data sources. The on-premises PostgreSQL database (primary node) has its replica node in Azure, connected via VPN or ExpressRoute.
- Data ingestion from the sources, through the replica, into an Azure SQL Server database using Azure Data Factory.
- Development of a Power BI dashboard, fed from the SQL Server database, which builds on the original reports of the ERP system.

## Value delivered

- Ingestion runs from the replica, so business operations are not affected.
- The main business areas have a dashboard for decision-making.
- The dashboard improves the visualisation of the data in the original ERP system reports and makes use of Power BI's capabilities.
