---
id: operador-apuestas-cuadro-mando-recursos-humanos
lang: en
title: Power BI human resources dashboard for a betting operator
cliente_display: Betting operator
cliente_publico: false
sector: Juego y Apuestas
tecnologia:
- Power BI
- Azure Data Factory
- Azure Blob Storage
- Azure SQL
- SharePoint
- Power Automate
- Microsoft Excel
tipo_proyecto: Plataforma
importe_label: Platform
anio: 2025
partner:
- Microsoft
practica: Ingeniería y visualización
problema: No me fío de mis datos y el regulador aprieta
familia: Business Intelligence y planificación
engagement: Proyecto
briefing: A global Power BI dashboard centralises payroll costs and budgets from multiple
  business units and countries, overcoming inconsistent source systems and file formats.
  The solution automates data ingestion, standardises key fields, and provides governed,
  traceable information for executive decision-making. Role-based access controls
  and automated reporting improve security, efficiency, and HR management agility.
---

## Context and business challenge

A betting operator needed to centralise staff cost information from all its business units, each of which reported it separately and in different formats. The aim was to enable comparisons and support decision-making at executive level.

## Solution

Logicalis developed a global Power BI dashboard that brings together, in a single place, the comparison of payroll costs and budgets across all the company's business units.

**Solution architecture**

- Data sources: each country's payroll systems, which differ from one another and feed SharePoint (digitised personnel files), and the Excel files for each country.
- Loading and ingestion: Power Automate moves the Excel files into Azure Blob Storage, with Azure Data Factory as orchestrator.
- Storage: Azure Blob Storage holds the data and the .CSV file backups, and Azure SQL processes the data.
- Consumption and visualisation: Power BI Service takes the data from Azure SQL and publishes the human resources dashboard to business users.

## Value delivered

- A unified and reliable view of staff costs, driving agility and quality in human resources management.
- Standardisation of key payroll and budget fields across all countries.
- Data traceability and governance, ensuring the integrity and consistency of information.
- Automation of processes and report generation, which optimises efficiency and reduces errors.
- Role-based access restrictions, for security and information protection.
