---
id: empresa-sector-inmobiliario-agente-virtual-negocio-residencial
lang: es
title: Agente virtual para el negocio residencial de una inmobiliaria
cliente_display: Empresa del sector inmobiliario
cliente_publico: false
sector: Inmobiliario
tecnologia:
- Microsoft Azure
- Azure OpenAI
- Azure AI Search
- Azure Blob Storage
- Azure Cosmos DB
- Azure Functions
- Azure App Service
- Python
tipo_proyecto: Vertical
importe_label: Vertical
anio: 2025
partner:
- Microsoft
practica: Data Science e IA
problema: Quiero vender más a los clientes que ya tengo
familia: Asistentes y agentes conversacionales
engagement: Proyecto
briefing: Se diseñó un agente virtual multilingüe para los canales web y móvil de
  una empresa inmobiliaria residencial, capaz de responder sobre propiedades, mostrar
  contenido visual y adaptar la atención a la intención del usuario. La solución combina
  indexación documental, conversación basada en IA, integración omnicanal y almacenamiento
  de interacciones, formularios y feedback para mejorar la captación de leads, la
  conversión y la experiencia de usuario.
---

## Contexto y reto de negocio

Una empresa del sector inmobiliario necesitaba un agente virtual para su negocio residencial que pudiera integrarse tanto en su app como en su web. El objetivo era ofrecer a los usuarios una experiencia más ágil, informativa y visual. El asistente debía ser multilingüe y proactivo, capaz de mostrar imágenes de las propiedades, captar leads mediante formularios contextuales y ofrecer una atención cálida y directa, adaptada a la intención del usuario.

## Solución

Para responder a este reto, se diseñó una solución en fases que integra distintos servicios de Azure:

- Fase 1 · Indexación: los documentos y las fichas de propiedades se almacenan en Azure Blob Storage y se indexan automáticamente con Azure AI Search.
- Fase 2 · Despliegue de la Web App: se desarrolló una Web App conectada a Azure OpenAI que permite conversar sobre los datos indexados.
- Fase 3 · Integración en canales: la Web App se integró en el frontend de la app y de la web de la marca, con una ventana de chatbot accesible para el usuario.
- Fase 4 · Captura de leads y métricas: las conversaciones, los formularios y el feedback se almacenan en Azure Cosmos DB, lo que da trazabilidad y permite la mejora continua.

## Valor entregado

La solución permite:

- Ofrecer una atención proactiva, visual y personalizada en varios idiomas.
- Aumentar la generación de leads cualificados mediante CTAs dinámicos y formularios contextualizados.
- Reducir el tiempo de respuesta y mejorar la tasa de conversión en las campañas de promoción residencial.
- Obtener trazabilidad de las interacciones para mejorar la experiencia de usuario (UX) y el rendimiento comercial.
