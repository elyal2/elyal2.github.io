---
id: agencia-viajes-sustitucion-nivel-1-consultas
lang: es
title: Sustitución del nivel 1 de consultas SAP con IA en una agencia de viajes
cliente_display: Agencia de viajes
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
briefing: Una agencia de viajes ha implementado un asistente conversacional basado
  en búsqueda semántica y modelos de lenguaje para automatizar el nivel 1 de consultas
  sobre SAP. La solución reorganiza la documentación, genera embeddings y utiliza
  un repositorio vectorial para proporcionar respuestas inmediatas, al tiempo que
  registra nuevos prompts y contexto técnico para enriquecer progresivamente la base
  de conocimiento. En una segunda fase, se prevé incorporar los tickets de Jira.
---

## Contexto y reto de negocio

El cliente, una agencia de viajes, tenía un servicio de consultas sobre SAP prestado por 5 técnicos que también se dedicaban a evolutivos. Necesitaba sustituir el nivel 1 de esas consultas.

## Solución

La solución, diseñada en un workshop conjunto, incorpora un canal de interacción con los usuarios de SAP y permite a los técnicos del service desk introducir nuevos prompts de contexto.

El alcance incluye:

- La copia y la reorganización de los documentos de SAP en Azure Data Lake Gen 2, donde los guarda Azure Functions.
- La extracción del valor semántico de los documentos. Azure Databricks y Azure Machine Learning preprocesan los datos, Azure OpenAI genera los embeddings con Ada-002 y estos se cargan en un repositorio vectorial sobre Azure Data Explorer.
- La orquestación de los pasos necesarios para generar las respuestas con los modelos LLM elegidos. Semantic Kernel recibe en tiempo real cada prompt de los usuarios, lo compara por similitud coseno con los embeddings específicos y obtiene la respuesta del modelo de Q&A basado en LLM (Davinci 003) de Azure OpenAI. Azure Functions procesa la salida.

Uno de los objetivos del MVP es medir los tiempos de respuesta para los usuarios. También se estudia la aplicabilidad de las respuestas o las derivas de las conversaciones, para valorar si hace falta introducir gestores de diálogo en segundo plano.

En una fase II, Azure Data Factory integra los tickets actuales de Jira y los guarda en el data lake para incorporarlos a la base de conocimiento.

## Valor entregado

- La respuesta a los usuarios de SAP es inmediata.
- Se registran los nuevos prompts que se consideran interesantes (por frecuentes o por complejos), con el contexto que aportan los técnicos actuales, y así la base de datos de Q&A sigue creciendo.
