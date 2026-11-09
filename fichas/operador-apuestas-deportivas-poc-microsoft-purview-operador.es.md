---
id: operador-apuestas-deportivas-poc-microsoft-purview-operador
lang: es
title: PoC de Microsoft Purview para un operador de apuestas deportivas
cliente_display: Operador de apuestas deportivas
cliente_publico: false
sector: Juego y Apuestas
tecnologia:
- Microsoft Purview
- Microsoft Azure
- SQL Server
- Azure Data Factory
- Azure Blob Storage
- Power BI
- Snowflake
tipo_proyecto: MVP/PoC
importe_label: MVP/PoC
anio: 2025
partner:
- Microsoft
- Snowflake
practica: Gobierno del dato
problema: No me fío de mis datos y el regulador aprieta
familia: Gobierno del dato, seguridad y compliance
engagement: Assessment
briefing: Se evaluaron las capacidades de Microsoft Purview para conectar, escanear
  y construir el linaje de datos en SQL Server, Data Factory, Blob Storage, Power
  BI y Snowflake. El assessment confirmó la viabilidad del linaje en Data Factory,
  Snowflake y Power BI, aunque el linaje end-to-end automático quedó limitado por
  la integración existente entre Snowflake y Power BI.
---

## Contexto y reto de negocio

Un operador de apuestas deportivas necesitaba evaluar las capacidades de Microsoft Purview para conectarse, escanear y construir el linaje de los datos contenidos en 5 orígenes de datos: SQL Server, Data Factory, Blob Storage, Power BI y Snowflake.

## Solución

Para cada uno de los 5 orígenes se importaron los metadatos y se documentó la capacidad de Microsoft Purview para observar el linaje de los objetos seleccionados.

- Assessment inicial de los sistemas origen.
- Comprobación del funcionamiento de los conectores y de su adecuación para importar metadatos.
- Análisis de viabilidad del linaje end-to-end automático.

## Valor entregado

- Se consiguió el linaje de los procesos de Data Factory, y el de Snowflake y el de Power BI por separado.
- El linaje end-to-end automático solo se vio limitado por la situación de Snowflake en ese momento (una tabla o vista como origen de un informe de Power BI).
