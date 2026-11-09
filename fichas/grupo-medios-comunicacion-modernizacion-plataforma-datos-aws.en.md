---
id: grupo-medios-comunicacion-modernizacion-plataforma-datos-aws
lang: en
title: Modernising the data platform on AWS for a media group
cliente_display: Media group
cliente_publico: false
sector: Medios y entretenimiento
tecnologia:
- AWS
- Amazon VPC
- Amazon S3
- AWS Lambda
- AWS Glue
- Amazon Redshift
- Amazon RDS
- MySQL
- Windows Server
- Power BI
- IBM Cognos
tipo_proyecto: Plataforma
importe_label: Platform
anio: 2025
partner:
- Microsoft
- AWS
practica: Ingeniería y visualización
problema: Mi plataforma de datos es cara, lenta y vieja
familia: Modernización de plataforma de datos
engagement: Proyecto
briefing: A media group modernized its legacy on-premises IBM BI platform by migrating
  audience and advertising revenue reporting to an AWS-based architecture. The solution
  processes approximately 3 TB of internal and external data annually, using layered
  data pipelines, AWS Glue cataloguing, AWS Lambda transformations, Amazon Redshift,
  and Amazon RDS for GDPR-sensitive data. Power BI replaced IBM Cognos, improving
  performance, enabling analyst self-service, reducing long-term TCO, and simplifying
  AI model development.
---

## Context and business challenge

A media group needed to renew its information platform and adapt it to its cloud-first strategy, which meant migrating its legacy BI platform, based on on-premises IBM products, to an architecture on AWS.

## Solution

Logicalis rebuilt the first BI project migrated to the new architecture, covering the audience reports (television and digital platform) and the advertising revenue reports. The work included building pipelines for internal and external data (~3 TB/year) and deploying around 40 reports and dashboards.

The architecture is deployed in an AWS VPC, which forms the back end. Data not subject to GDPR passes through three Amazon S3 buckets (Landing, Normalized and Transformed). AWS Lambda functions move it from Normalized to Transformed and on to Amazon Redshift, and AWS Glue (Crawler and Data Catalog) catalogues the Transformed layer. Data subject to GDPR follows a separate path, from an S3 bucket (PreLanding) to Amazon RDS (MySQL).

On the front end, Power BI replaces IBM Cognos as the data consumption tool and connects to Amazon Redshift and Amazon RDS over ODBC through a gateway running on Windows Server.

## Value delivered

- Better performance than the legacy infrastructure.
- Long-term savings in total cost of ownership.
- Self-service consumption by analysts.
- Simpler development of AI models.
