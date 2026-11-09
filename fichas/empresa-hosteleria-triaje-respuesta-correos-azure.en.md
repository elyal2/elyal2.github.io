---
id: empresa-hosteleria-triaje-respuesta-correos-azure
lang: en
title: Email triage and replies with Azure OpenAI for a hospitality company
cliente_display: Hospitality company
cliente_publico: false
sector: Turismo y Hostelería
tecnologia:
- Microsoft Azure
- Azure OpenAI
- Databricks
- Delta Lake
- Azure Data Factory
- Azure Machine Learning
- Azure Data Explorer
- Semantic Kernel
- Azure Functions
- Salesforce
tipo_proyecto: Vertical
importe_label: Vertical
anio: 2025
partner:
- Microsoft
- Databricks
practica: Data Science e IA
problema: La atención al cliente está saturada
familia: Asistentes y agentes conversacionales
engagement: Proyecto
briefing: A hospitality company implemented an AI-enabled email service to ensure
  customer requests are captured, routed to the correct Salesforce queues, and answered
  more efficiently. The solution combines automated triage, knowledge-based suggested
  replies, machine-learning classification, and unattended responses for selected
  queues. It reduces response times, improves customer satisfaction, and increases
  the rate of effective case resolution.
---

## Context and business challenge

A hospitality company received a high volume of emails with requests from end users and needed to use technology to improve its agents’ capabilities so they could keep up with the workload. It also needed to make sure that every customer request was received, because many were lost during the conversation with the chatbot. The aim was to improve customer satisfaction and make the service provided to customers more efficient.

## Solution

To meet these objectives, the project is organised in four phases:

- Phase 1 · Triage: the solution picks up incoming messages and queues them in the correct Salesforce inbox, with no human assistance.
- Phase 2 · Suggested reply in queue 2: an assistant is added that, when the email reaches the agent, suggests the reply to send to the customer.
- Phase 3: the scope of phase 2 is extended and suggested replies to customers are applied across all queues.
- Phase 4: in some queues, replies are sent unattended. In other words, the customer receives an AI-generated reply without any agent being involved.

**Architecture**

Azure Data Factory collects the sources (the knowledge base and bot information, emails tagged by application queue and data for future training) and Databricks preprocesses them in Bronze, Silver and Gold layers on Delta Lake. The preprocessed data moves into Azure Machine Learning. From there, Azure OpenAI generates the embeddings and they are stored in Azure Data Explorer. Semantic Kernel works with Azure Data Explorer using cosine similarity with specific embeddings, and generates, checks and deploys the prompt. Azure Machine Learning also feeds a classifier with training, testing and a Model Registry. Semantic Kernel and the classifier each connect to their own Azure Function, which takes the customer’s email and returns a personalised reply. The architecture can be extended to real-time prompting with the customer.

## Value delivered

The solution delivers these improvements:

- Lower average response time to customers.
- Higher satisfaction with customer service.
- A higher percentage of emails with a correct reply that resolves the case raised.
- Automated sending of emails in unattended mode.
