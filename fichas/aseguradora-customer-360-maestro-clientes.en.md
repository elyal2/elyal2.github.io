---
id: aseguradora-customer-360-maestro-clientes
lang: en
title: Customer 360 and customer master on Snowflake and AWS for an insurer
cliente_display: Insurer
cliente_publico: false
sector: Seguros
tecnologia:
- Snowflake
- AWS
- dbt
- AWS DMS
- AWS Lambda
- AWS Glue
- Amazon S3
- Amazon API Gateway
- Amazon Cognito
- AWS Amplify
- Streamlit
- Active Directory
- MySQL
- SQL Server
- Navision
- Zoho CRM
- DBeaver
tipo_proyecto: Plataforma
importe_label: Platform
anio: 2025
partner:
- AWS
- Snowflake
practica: Ingeniería y visualización
problema: Mi plataforma de datos es cara, lenta y vieja
familia: Gobierno del dato, seguridad y compliance
briefing: An insurer implemented a Customer 360 solution on Snowflake and AWS, consolidating
  data from ERP, CRM, web and other channels into a governed customer master and golden
  record. Near-real-time replication, event-driven ingestion and data quality controls
  improve consistency, availability and GDPR-aware customer management. The platform
  also enables secure API access, data democratisation and advanced analytics for
  personalised offers and improved service experiences.
---

## Context and business challenge

An insurer needed a holistic understanding of its customers, so that the information available covered every possible area of customer knowledge. Its policy sales and customer relationship cycle (pre-sales, sales and after-sales) relied on different applications and platforms (ERP, CRM, web portal, etc.), and master data could come in through different input channels.

It also needed to set up a customer master providing the golden record for identification, contactability, GDPR and flags/markers data, and to move its core insurance system to a modern cloud platform.

In addition, it wanted to apply analytical techniques and advanced analytics to make customers the best personalised offer and give them the best service experience.

## Solution

Logicalis designed a Customer 360 on Snowflake and AWS. A single Snowflake account holds the customer master and the 360 View, each with its RAW, STAGING and CONSUMPTION layers, and the 360 View obtains customer data from the master through views.

- The Customer 360 model starts from the person (identification and additional data, privacy and consent, contactability, family units and person-to-person relationships, usage and preferences, and flags, signals and indicators), who takes part in simulations and quotes (identification and additional data, cover and guarantees, and conversion ratios) and in policies (additional participation data, cover and guarantees, endorsements, contactability, and flags, signals and indicators). Each policy has its own claims and benefits (identification data, resolution history and satisfaction level) and, through the participation identification data, its invoices (billing status, and non-payment status and history). Each invoice is linked, through its payments and refunds, to its premium receipts (item breakdown, status and history).
- AWS DMS replicates changes from the ERP (MySQL) and Navision (SQL Server) through CDC, so they reach the customer master and the 360 View as soon as they happen. The customer channel and Zoho CRM come in through an API call or a periodic CSV export. Customer and non-customer data land in separate Amazon S3 buckets, from which AWS Lambda, triggered by events, and AWS Glue load customer data into the master and non-customer data into the 360 View.
- dbt applies a data quality framework (usefulness, accuracy, validity, uniqueness, integrity, consistency and timeliness) with source, target, validity and freshness checks, unit testing and documentation with dbt\_expectations, continuous integration in dbt Cloud with dbt audit\_helper and testing with dbt\_utils macros. It also builds and maintains the 360 View datamart.
- The Snowflake SQL API is wrapped and published as REST APIs in Amazon API Gateway. Amazon Cognito secures user access, with users federated with Active Directory via AD Connector or a VPN client through an edge node, and data consumers connect securely to the APIs, including from SQL query tools (DBeaver, JDBC, ODBC).
- The front-end layer supports three options: a Streamlit app that interacts with Snowflake, a web app hosted on the customer's premises that consumes the APIs published in API Gateway, or AWS Amplify Hosting via API Gateway.

## Value delivered

- Shields the business from the complexity of a policy sales and customer relationship cycle that relies on different applications and platforms.
- Ensures the consistency and quality of the information, especially in master data.
- Improves data availability, with data arriving in near real time, and enables integration with other applications through open industry standards.
- Enables new use cases for advanced analytics and data democratisation.
