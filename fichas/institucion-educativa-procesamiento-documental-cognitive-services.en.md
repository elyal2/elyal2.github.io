---
id: institucion-educativa-procesamiento-documental-cognitive-services
lang: en
title: Document processing with Cognitive Services for an educational institution
cliente_display: Educational institution
cliente_publico: false
sector: Educación
tecnologia:
- Microsoft Azure
- Azure Form Recognizer
- Power Apps
- SharePoint
- Azure Data Factory
- Azure Data Lake Storage
- Salesforce
tipo_proyecto: MVP/PoC
importe_label: MVP/PoC
anio: 2025
partner:
- Microsoft
practica: Data Science e IA
problema: Nos ahogamos en documentos y papeleo
familia: Inteligencia documental
engagement: Assessment
briefing: An educational institution needed to extract structured information from
  admissions documents such as diplomas, certificates and CVs stored in SharePoint.
  Logicalis conducted a proof of technology comparing Azure Form Recognizer and Power
  Apps for OCR, metadata extraction and process automation, with JSON outputs stored
  in Azure Data Lake Storage and integrated with the data warehouse. The assessment
  identified documents requiring additional model training and provided a recommendation
  based on each solution’s capabilities and limitations.
---

## Context and business challenge

During its admissions process, an educational institution received a large number of documents (diplomas, certificates, CVs, etc.), which it stored unprocessed in its document management system (SharePoint). It wanted to extract value from them to improve its current processes.

## Solution

After an extensive analysis, Logicalis selected two Microsoft options (Azure Form Recognizer and Power Apps) as the best fit for the requirements, based on the level of entity, metadata and data extraction and on process automation.

- Azure Form Recognizer: a powerful solution that can use several services, including customisable AI models, with strong extraction, transformation and loading capabilities via API.
- Power Apps: a generic solution that extracts data using OCR.

The work centred on a proof of technology with both solutions, which analysed in depth the sources and the data and metadata each one extracts in a semi-structured format (JSON), as well as the degree of automation each tool offers to obtain the data.

In the architecture, documents from SharePoint go through Azure Form Recognizer (OCR) or Power Apps, which return the data as JSON. These JSON files (for example, those for each student's CV and ID document) are stored in the raw zone of Azure Data Lake Storage, and Azure Data Factory connects the data lake to the DWH, part of a set of systems that also includes Salesforce, the ERP and the CRM.

## Value delivered

The proof of technology provided:

- Identification of the source files that need analytical models with additional training to obtain the required data.
- The pros and cons of both Microsoft solutions, and a recommendation.
