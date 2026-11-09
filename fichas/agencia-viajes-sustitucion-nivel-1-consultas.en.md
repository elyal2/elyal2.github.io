---
id: agencia-viajes-sustitucion-nivel-1-consultas
lang: en
title: Replacing level 1 SAP query support with AI at a travel agency
cliente_display: Travel agency
cliente_publico: false
sector: Turismo y Hostelería
tecnologia:
- Microsoft Azure
- Azure OpenAI
- Azure Databricks
- Azure Machine Learning
- Azure Data Lake Storage Gen2
- Azure Data Factory
- Azure Functions
- Azure Data Explorer
- Semantic Kernel
- Jira Software
- SAP
tipo_proyecto: Vertical
importe_label: Vertical
anio: 2025
partner:
- Microsoft
- Databricks
practica: Data Science e IA
problema: Mi gente pierde horas en tareas repetitivas
familia: Asistentes y agentes conversacionales
briefing: A travel agency is implementing an AI-powered self-service channel to replace
  Level 1 support for SAP queries, using document processing, semantic search, embeddings,
  and large language models. The solution enables service desk technicians to add
  contextual prompts, continuously expanding the knowledge base while measuring response
  times, answer relevance, and conversational drift. A later phase will integrate
  Jira tickets to enrich the knowledge repository.
---

## Context and business challenge

The client, a travel agency, had an SAP query service run by 5 technicians who also worked on enhancements. It needed to replace level 1 support for these queries.

## Solution

The solution, designed in a joint workshop, adds a channel for interacting with SAP users and allows the service desk technicians to enter new context prompts.

The scope covers:

- Copying and reorganising the SAP documents in Azure Data Lake Gen 2, where Azure Functions saves them.
- Extracting the semantic value of the documents. Azure Databricks and Azure Machine Learning preprocess the data, Azure OpenAI generates the embeddings with Ada-002, and these are loaded into a vector repository on Azure Data Explorer.
- Orchestrating the steps needed to generate the answers with the selected LLMs. Semantic Kernel receives each user prompt in real time, matches it against specific embeddings by cosine similarity and gets the answer from the LLM-based Q&A model (Davinci 003) in Azure OpenAI. Azure Functions processes the output.

One of the objectives of the MVP is to measure response times for users. The applicability of the answers, or how conversations drift, is also studied to assess whether background dialogue managers need to be introduced.

In Phase II, Azure Data Factory integrates the existing Jira tickets and saves them in the data lake to add them to the knowledge base.

## Value delivered

- SAP users get an immediate answer.
- New prompts considered useful (because they are frequent or complex) are recorded with the context provided by the current technicians, so the Q&A database keeps growing.
