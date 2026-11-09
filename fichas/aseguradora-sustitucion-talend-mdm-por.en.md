---
id: aseguradora-sustitucion-talend-mdm-por
lang: en
title: Replacing Talend MDM with AWS services for an insurer
cliente_display: Insurer
cliente_publico: false
sector: Seguros
tecnologia:
- AWS
- Amazon API Gateway
- AWS Lambda
- Amazon SQS
- MySQL
- JBoss Fuse
- Talend MDM
tipo_proyecto: Plataforma
importe_label: Platform
anio: 2025
partner:
- AWS
practica: Ingeniería y visualización
problema: Mi plataforma de datos es cara, lenta y vieja
familia: Gobierno del dato, seguridad y compliance
engagement: Proyecto
briefing: An insurer replaced an unsupported on-premises master data management platform
  with a modular solution built on AWS. The solution orchestrates the creation, update
  and deletion of product, supplier and customer master data, using AWS Lambda and
  message queues to process transactions, manage retries and route failed messages.
  It provides a unified view of master data, operational continuity, scalability and
  usage-based cost optimisation.
---

## Context and business challenge

An insurer ran Talend MDM on-premises, a tool that was due to lose support and to drive up costs with features the company did not need. To ensure operational continuity, it needed to replace the tool.

## Solution

Logicalis developed and implemented a solution for the client based on Amazon Web Services (AWS).

- Orchestrated process flows were implemented to insert, update and delete the company's product, supplier and customer master data.
- The development work covered the management of all attributes, especially the master data identifiers in the company's ERP, CRM and core insurance systems, with queues to manage the transactions.
- In the architecture, Amazon API Gateway receives calls from JBoss Fuse web services, and AWS Lambda functions process them through Amazon SQS queues. Processed records are stored in MySQL, and the output message is formatted according to the matching rules before it is sent to JBoss Fuse. Failed messages are retried and, after 10 failures, move to a dead-letter queue.

## Value delivered

- A single view of master data, for operations as well as for analytics and decision-making.
- Cost optimisation, by developing and paying per use only for the features that the company's processes require.
- Scalability of the solution, with the processes split into modules.
- Operational continuity.
