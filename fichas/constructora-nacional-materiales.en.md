---
id: constructora-nacional-materiales
lang: en
title: Artificial Intelligence MVP for Construction Materials
cliente_display: National Construction Company
cliente_publico: false
sector: Construcción
tecnologia:
- Watsonx.ai
- Watsonx Discovery
- Code Engine
- Excel
tipo_proyecto: MVP/PoC
importe_label: MVP/PoC
anio: 2025
partner:
- IBM
bu: Data & AI
practica: Data Science e IA
problema: Mi gente pierde horas en tareas repetitivas
familia: Inteligencia documental
engagement: Proyecto
tags:
- Generative AI
- Similarity search
- cross-encoder
- BC3
- Data enrichment
- Dimensional validation
- Queue management
briefing: A national construction company defined an MVP to automate the analysis
  of BC3 and Excel construction estimates, decomposing line items and matching materials
  with an environmental impact database. The proposed solution combines generative
  AI, lexical and similarity search, queue-based processing, dimensional validation
  and automated scaling to reduce processing time, improve productivity and identify
  lower-impact alternatives. Implementation is pending, so the stated benefits remain
  expected outcomes.
---

## Context and business challenge

A national construction company needed to streamline the analysis of construction designs and estimates in BC3 format in order to identify valuable materials and match them with an environmental impact database. The process required manually breaking down line items, interpreting heterogeneous descriptions and locating comparable materials. This limited productivity, hindered scalability and increased validation efforts. The project was defined as a minimum viable product (MVP) through co-creation, functional discovery and technical deep-dive sessions.

## Solution

A solution based on generative AI, lexical search and similarity search was designed. BC3 or Excel files are preprocessed, and their line items are added to a queue for decomposition. watsonx.ai is used to extract and enrich elements, generate descriptions and support validation, while watsonx Discovery enables the search and retrieval of materials from the enriched database. Code Engine integrates the components, manages processing, scales execution and generates results and reports. The workflow includes text cleaning, removal of codes and dimensions to make searches more flexible, complementary Internet searches, and dimensional validation with unit standardisation and a defined tolerance for accepting or rejecting mappings.

## Value delivered

As this is an MVP proposal that is still pending implementation, the results are expected outcomes. The solution is expected to reduce the processing time for each BC3 file from approximately two weeks to around 16 hours, significantly improving team productivity. It should also automate material decomposition and mapping, increase the capacity to process large volumes of line items and facilitate the identification of lower-environmental-impact alternatives. Queue-based design and automated scaling will allow capacity to adapt to different demand levels, while the solution and knowledge transfer will promote greater autonomy for the internal team.
