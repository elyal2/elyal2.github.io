---
id: operador-telecomunicaciones-base-conocimiento-resolver-incidencias
lang: es
title: Base de conocimiento para resolver incidencias en una telco
cliente_display: Operador de telecomunicaciones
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
importe_label: Plataforma
anio: 2025
partner:
- Microsoft
practica: Data Science e IA
problema: Operamos a ciegas y las incidencias nos pillan
familia: Observabilidad y AIOps
briefing: Un operador de telecomunicaciones automatizó la gestión y remediación de
  incidencias mediante un flujo basado en inteligencia artificial y búsqueda semántica.
  La solución transforma datos históricos y detalles de nuevas incidencias en embeddings,
  recupera casos similares mediante similitud del coseno y envía las recomendaciones
  al motor de remediación. Esto agiliza la resolución de problemas y mejora la calidad
  del servicio en los entornos operativos.
---

## Contexto y reto de negocio

Un operador de telecomunicaciones necesitaba dar respuestas eficaces a sus incidencias.

## Solución

La solución responde a cada incidencia analizando parámetros clave, como su título y otros identificadores relevantes. Utiliza embeddings generados por OpenAI para buscar y recuperar valoraciones similares en una base de datos alojada en Data Explorer, mediante la similitud del coseno.

- Como paso previo, la Function 1 envía a la base de conocimiento, implementada en un servicio de Cognitive Search, la información histórica de severidades de un sistema interno transformada en vectores, y la actualiza periódicamente.
- La Function 2 recibe una incidencia del ITSM, se queda con los campos de interés del JSON y los almacena en la StorageQueue 1.
- La Function 3 recupera la información de la StorageQueue 1, la envía a OpenAI para transformarla en vectores, consulta los vectores más adecuados y envía la respuesta de OpenAI a la StorageQueue 2.
- La Function 4 recupera la información de la StorageQueue 2 y la envía al motor de remediación automática con todo lo necesario para ejecutar la remediación.

## Valor entregado

- La automatización agiliza la resolución de problemas en la gestión de incidencias.
- Mejora la calidad del servicio que se ofrece en los entornos operativos.
