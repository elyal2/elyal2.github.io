---
id: universidad-data-warehouse-lakehouse-azure
lang: es
title: Del data warehouse a un lakehouse en Azure Synapse para una universidad
cliente_display: Universidad
cliente_publico: false
sector: Educación
tecnologia:
- Microsoft Azure
- Azure Synapse Analytics
- Databricks
- Azure Data Lake Storage Gen2
- Azure Data Factory
- Azure Machine Learning
- Power BI
- Azure DevOps
- Azure Key Vault
- Azure Purview
- Azure Monitor
- IBM Db2 Warehouse
- Salesforce
- Excel
tipo_proyecto: MVP/PoC
importe_label: MVP/PoC
anio: 2025
partner:
- Microsoft
- Databricks
practica: Ingeniería y visualización
problema: Mi plataforma de datos es cara, lenta y vieja
familia: Modernización de plataforma de datos
engagement: Assessment
briefing: Logicalis ayudó a una universidad a evolucionar desde un entorno heterogéneo
  basado en IBM Db2 Warehouse hacia un lakehouse corporativo sobre Azure Synapse Analytics.
  La nueva arquitectura integra Databricks, Azure Data Lake Storage Gen2, Data Factory,
  SQL, Power BI y Azure Machine Learning para centralizar, transformar y explotar
  datos de múltiples fuentes. La solución mejora la calidad, escalabilidad, eficiencia
  y facilidad de mantenimiento de la plataforma analítica.
---

## Contexto y reto de negocio

El cliente, una universidad, tenía una solución heterogénea de productos de datos que quería simplificar, evolucionando sus capacidades de un paradigma de data warehouse basado en IBM Db2 Warehouse a un lakehouse corporativo basado en Azure Synapse de Microsoft. También necesitaba resolver sus problemas de calidad.

## Solución

Logicalis acompañó a la universidad en la selección del nuevo stack de analítica, basado en Azure Synapse.

**Arquitectura del nuevo stack**

- Ingesta con Databricks desde dos sistemas internos, Salesforce y otras fuentes (ficheros Excel y TXT) hacia Azure Data Lake Storage Gen2.
- Databricks lleva los datos del lago a Azure Synapse Analytics, que integra Databricks, Data Factory y SQL, con los esquemas STG (staging) y DW (data warehouse).
- Consumo con Power BI y Azure Machine Learning.
- Toda la plataforma vive en una suscripción DEV/PRO, junto con Azure DevOps, Azure Monitor, Azure Key Vault y Azure Purview.

## Valor entregado

- El nuevo stack permite a la universidad resolver sus problemas de calidad y la dota de una plataforma analítica de datos eficiente, moderna y fácil de mantener.
- Como repositorio centralizado, el lakehouse da más potencia a la organización al combinar capacidades de data lake y de data warehouse.
- Azure Synapse Analytics reúne la integración de datos, el almacenamiento de datos empresariales y el análisis de macrodatos, y mejora la experiencia de acceso a los datos de la universidad.
- Permite consultar los datos a gran escala y de diversas formas, con opciones sin servidor o dedicadas.
- Ofrece una experiencia unificada para ingerir, explorar, preparar, transformar, administrar y servir datos, con el fin de satisfacer las necesidades inmediatas de inteligencia empresarial y aprendizaje automático.
