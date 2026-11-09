---
id: aseguradora-transcripcion-llamadas-busquedas-enriquecidas
lang: en
title: Call transcription and enriched search for an insurer
cliente_display: Insurer
cliente_publico: false
sector: Seguros
tecnologia:
- Microsoft Azure
- Azure Cognitive Services (Speech-to-text)
- Azure Cognitive Search
- Azure Functions
- Azure Data Lake Storage
- AWS
- AWS Glue
- AWS Glue Data Catalog
- Amazon S3
- Amazon S3 Glacier
- Amazon Transcribe
- AWS Lambda
- Amazon Elasticsearch Service
tipo_proyecto: Plataforma
importe_label: Platform
anio: 2025
partner:
- Microsoft
- AWS
practica: Data Science e IA
problema: Mi plataforma de datos es cara, lenta y vieja
familia: Modernización de plataforma de datos
engagement: Proyecto
briefing: An insurer implemented cloud-based data lakes to reduce the cost of retaining
  call-centre audio while turning conversations into searchable business information.
  Audio files are ingested, catalogued, archived to cold storage and transcribed using
  AI, enabling search and future sentiment analysis across calls. The solution was
  delivered through both Azure and AWS architectures, with the AWS implementation
  using Glue, the Glue Data Catalog and Lambda.
---

## Context and business challenge

An insurer had a repository of audio files supplied by a call centre provider, with very high costs both per file and for retention time. It needed to reduce that cost and put the information in its calls to work for the business.

## Solution

The solution takes advantage of the potential savings of the cloud provider's cold storage to process that information and generate business insights.

**Azure implementation**

Logicalis designed and implemented a data lake based on the Azure reference architecture, using only the components needed and fully extensible in functionality.

Audio files arrive from on-premises in Data Lake Storage and are archived to a second Data Lake Storage. Azure Functions pass them through Cognitive Services Speech-to-text, store the text in Data Lake Storage, which is also archived, and send it to Cognitive Search.

**AWS implementation**

Logicalis designed and implemented a data lake based on the AWS reference architecture, using only the components needed and fully extensible in functionality.

An AWS Glue job collects the audio files from an FTP server, registers them in the AWS Glue Data Catalog and stores them in an Amazon S3 bucket. Amazon Transcribe turns each audio file into a text file in a second bucket, and the text goes to Amazon Elasticsearch Service for search. Lifecycle policies archive data from S3 to S3 Glacier, and the data lake also includes an AWS Lambda function.

## Value delivered

**Azure implementation**

- Audio storage costs fell by 28%.
- Every call to the call centre is transcribed with Speech-to-text (Cognitive Services), and the resulting text can be searched easily with Cognitive Search.
- The data lake supports adding automated sentiment analysis of each call to the call centre.

**AWS implementation**

- Audio storage costs fell by 48%.
- Every call to the call centre is transcribed with Amazon Transcribe (AI), and the resulting text can be searched easily with Elasticsearch.
- The data lake supports adding automated sentiment analysis of each call to the call centre.
