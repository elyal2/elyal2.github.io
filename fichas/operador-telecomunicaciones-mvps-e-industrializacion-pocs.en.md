---
id: operador-telecomunicaciones-mvps-e-industrializacion-pocs
lang: en
title: MVPs and industrialisation of AI PoCs at a telco
cliente_display: Telecommunications operator
cliente_publico: false
sector: Telecomunicaciones
tecnologia:
- Microsoft Azure
- Azure OpenAI
- Azure Databricks
- Azure Machine Learning
- Azure Data Factory
- Azure Functions
- Azure Data Lake Storage
- Azure Queue Storage
- Semantic Kernel
- Azure Data Explorer
- Azure App Service
- Power BI
- Power Apps
tipo_proyecto: Plataforma
importe_label: Platform
anio: 2025
partner:
- Microsoft
- Databricks
practica: Data Science e IA
problema: Operamos a ciegas y las incidencias nos pillan
familia: Observabilidad y AIOps
engagement: Proyecto
briefing: A telecommunications operator industrialised four AI use cases for incident
  classification, analysis and root-cause identification, with the goal of reducing
  mean time to resolution. The solution combines Azure data ingestion, machine learning,
  Azure OpenAI, semantic embeddings and prompt orchestration, with model versioning
  and consumption through web, BI and low-code applications. Logicalis delivered the
  multidisciplinary capability to move the PoCs into pre-production and production,
  supporting retraining, tuning and automated remediation.
---

## Context and business challenge

A telecommunications operator was working on several use cases to improve how incidents in its systems were categorised and analysed. Its ultimate goal was to reduce MTTR (mean time to resolution) and pinpoint the origin of incidents in complex environments.

## Solution

Together with Microsoft, Logicalis designed several use cases as proofs of concept (PoCs) to address different needs, and took on their industrialisation once they were up and running.

The main scope was to industrialise four use cases and to build the pre-production environments and the production environment. Logicalis provided the multidisciplinary team.

The solution incorporates OpenAI's LLM, consumed as a service (Azure OpenAI), to enable NLP capabilities, and an embeddings database in Azure Data Explorer to store the semantic layer.

**Azure architecture**

- Ingestion: Azure Data Factory loads data from the source system into Azure Data Lake Storage on a schedule, and Azure Functions receives incidents and stores them in Azure Queue Storage queues.
- Training: once the data is prepared, Azure Databricks and Azure Machine Learning train the models, get embeddings from Azure OpenAI and save them in Azure Data Explorer.
- Versioning: models are saved for inference in a model registry that versions them.
- Prompt orchestration: Semantic Kernel orchestrates prompts on Azure OpenAI from the queued data and calculates cosine similarity against specific embeddings in Azure Data Explorer.
- Consumption: models are deployed for use through a web app, Power BI and Power Apps.

## Value delivered

- The LLM and the semantic layer enable automatic remediation, with search for relevant entities and root causes, and with automatic classifiers.
- Industrialisation has taken the use cases from the PoC environment to pre-production and production, and has enabled model retraining, tuning and versioning in line with the best practices established by Microsoft.
