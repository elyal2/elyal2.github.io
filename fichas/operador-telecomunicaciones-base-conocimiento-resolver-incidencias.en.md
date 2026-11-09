---
id: operador-telecomunicaciones-base-conocimiento-resolver-incidencias
lang: en
title: Knowledge base for incident resolution at a telco
cliente_display: Telecommunications operator
cliente_publico: false
sector: Telecomunicaciones
tecnologia:
- Microsoft Azure
- Azure Functions
- OpenAI
- Azure Cognitive Search
- Azure Data Explorer
- Azure Queue Storage
tipo_proyecto: Plataforma
importe_label: Platform
anio: 2025
partner:
- Microsoft
practica: Data Science e IA
problema: Operamos a ciegas y las incidencias nos pillan
familia: Observabilidad y AIOps
briefing: A telecommunications operator implemented an AI-driven incident response
  workflow that analyzes incident attributes and retrieves similar historical assessments
  using OpenAI-generated embeddings and cosine similarity. The solution uses multiple
  functions and queues to ingest historical severity data, process ITSM incidents,
  generate recommendations, and trigger automated remediation. This accelerates incident
  resolution and improves service quality in operational environments.
---

## Context and business challenge

A telecommunications operator needed to respond effectively to its incidents.

## Solution

The solution responds to each incident by analysing key parameters, such as its title and other relevant identifiers. It uses OpenAI-generated embeddings to search for and retrieve similar assessments from a database hosted in Data Explorer, based on cosine similarity.

- As a preliminary step, Function 1 sends historical severity information from an internal system, transformed into vectors, to the knowledge base implemented in a Cognitive Search service, and updates it periodically.
- Function 2 receives an incident from the ITSM, keeps the relevant fields from the JSON and stores them in StorageQueue 1.
- Function 3 retrieves the information from StorageQueue 1, sends it to OpenAI to be transformed into vectors, queries the most suitable vectors and sends OpenAI's response to StorageQueue 2.
- Function 4 retrieves the information from StorageQueue 2 and sends it to the automatic remediation engine, with everything needed to carry out the remediation.

## Value delivered

- The automation speeds up problem resolution in incident management.
- It improves the quality of the service delivered in operational environments.
