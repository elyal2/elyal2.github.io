---
id: empresa-sector-inmobiliario-triaje-ia-comunicaciones-administracion
lang: en
title: AI triage of public authority correspondence for a real estate company
cliente_display: Real estate company
cliente_publico: false
sector: Inmobiliario
tecnologia:
- AWS
- Amazon Bedrock
- Amazon S3
- Amazon SQS
- AWS Lambda
- Amazon Textract
- Amazon CloudWatch
- Amazon API Gateway
- AWS Cost Explorer
- PostgreSQL
- Grafana
tipo_proyecto: Vertical
importe_label: Vertical
anio: 2025
partner:
- AWS
practica: Data Science e IA
problema: Nos ahogamos en documentos y papeleo
familia: Inteligencia documental
engagement: Proyecto
briefing: A real estate organisation needed to streamline the triage and processing
  of correspondence received from public authorities through multiple channels. The
  implemented AWS-based solution adds searchable text, automatically classifies documents,
  extracts business-relevant fields, and provides a web interface with traceability
  and operational KPIs. This has accelerated processing, improved access to information,
  and strengthened document control and decision-making.
---

## Context and business challenge

One of our real estate clients faced a key challenge in managing its correspondence with public authorities efficiently. Documents arrived through multiple channels (registered mail and email, among others) and, although they were digitised with a high-quality OCR scanner and stored via SFTP, they lacked a text layer that allowed them to be searched and processed quickly.

They asked us to assess and optimise their correspondence triage process to achieve more structured and efficient management.

## Solution

To maximise the value of the process and speed up document management, we implemented a solution based on three key processes.

- Adding a text layer to digital documents so they can be indexed and searched efficiently.
- Automated analysis and intelligent classification of documents by type.
- Extraction of key data into structured files, according to business needs.

We also developed a web front end that presents the information in a clear, intuitive and accessible way.

**AWS architecture**

Documents are copied to Amazon S3, where an event places them in an Amazon SQS queue. A first AWS Lambda function calculates the file's MD5 and checks against the database that it has not already been processed. The next functions extract the text with Amazon Textract and store it in a new folder, identify the document type and, where needed, extract the structured fields. These functions also analyse the quality of the text, not just its content, and rely on the LLMs available in Amazon Bedrock throughout.

Every function leaves traceability in the database and through events that are captured for later use. Amazon CloudWatch collects these events and feeds a Grafana dashboard, and the information is used through a small business web app and an alarm table with technical KPIs.

## Value delivered

- Faster, automated processes.
- Immediate access to relevant information.
- Greater document traceability and control.
- Optimised management and decision-making.
