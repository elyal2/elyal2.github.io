---
id: operador-telecomunicaciones-mvps-e-industrializacion-pocs
lang: es
title: MVPs e industrialización de PoCs de IA en una telco
cliente_display: Operador de telecomunicaciones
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
importe_label: Plataforma
anio: 2025
partner:
- Microsoft
- Databricks
practica: Data Science e IA
problema: Operamos a ciegas y las incidencias nos pillan
familia: Observabilidad y AIOps
engagement: Proyecto
briefing: Un operador de telecomunicaciones industrializó cuatro casos de uso de inteligencia
  artificial para categorizar incidencias, identificar causas raíz y reducir el MTTR.
  La solución combina Azure OpenAI, Azure Data Explorer, Azure Databricks, Azure Machine
  Learning y servicios de ingesta y orquestación para entrenar, versionar y desplegar
  modelos en preproducción y producción. Los resultados permiten automatizar la remediación
  y habilitar el consumo desde aplicaciones web, Power BI y Power Apps.
---

## Contexto y reto de negocio

Un operador de telecomunicaciones trabajaba en distintos casos de uso para mejorar la categorización y el análisis de las incidencias de sus sistemas. Su objetivo último era reducir el MTTR (tiempo medio de resolución) y determinar el origen de las incidencias en entornos complejos.

## Solución

Junto a Microsoft, Logicalis diseñó varios casos de uso como pruebas de concepto (PoC) para cubrir distintas necesidades y abordó su industrialización una vez puestos en marcha.

El alcance principal fue la industrialización de cuatro casos de uso y la creación de los entornos previos y del entorno productivo. Logicalis aportó el equipo multidisciplinar.

La solución incorpora el LLM de OpenAI, consumido como servicio (Azure OpenAI), para habilitar funcionalidades de NLP, y una base de datos de embeddings en Azure Data Explorer para almacenar la capa semántica.

**Arquitectura en Azure**

- Ingesta: Azure Data Factory carga de forma programada los datos del sistema de origen en Azure Data Lake Storage, y Azure Functions recibe las incidencias y las guarda en colas de Azure Queue Storage.
- Entrenamiento: con los datos preparados, Azure Databricks y Azure Machine Learning entrenan los modelos, obtienen embeddings de Azure OpenAI y los guardan en Azure Data Explorer.
- Versionado: los modelos se guardan para inferencia en un registro de modelos que los versiona.
- Orquestación de prompts: Semantic Kernel orquesta los prompts sobre Azure OpenAI a partir de los datos de las colas y calcula la similitud coseno con embeddings concretos de Azure Data Explorer.
- Consumo: los modelos se despliegan para usarse desde una aplicación web, Power BI y Power Apps.

## Valor entregado

- El LLM y la capa semántica permiten la remediación automática, con la búsqueda de entidades relevantes y causas raíz y con clasificadores automáticos.
- La industrialización ha llevado los casos de uso del entorno de PoC a los de preproducción y producción, y ha permitido el reentrenamiento, los ajustes y el versionado de los modelos según las mejores prácticas establecidas por Microsoft.
