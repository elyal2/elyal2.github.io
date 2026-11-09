---
id: compania-suministro-agua-solucion-big-data-azure
lang: es
title: Solución big data en Azure para telemetría y SAP de una compañía de agua
cliente_display: Compañía de suministro de agua
cliente_publico: false
sector: Energía y Utilities
tecnologia:
- Microsoft Azure
- Azure Blob Storage
- Azure Files
- Azure Synapse Analytics
- Azure Cosmos DB
- Azure Data Factory
- Databricks
- Azure Kubernetes Service
- Azure Monitor
- Azure Key Vault
- SAP
- Oracle
- Talend
- MicroStrategy
tipo_proyecto: Plataforma
importe_label: Plataforma
anio: 2025
partner:
- Microsoft
- Databricks
practica: Ingeniería y visualización
problema: Operamos a ciegas y las incidencias nos pillan
familia: Modernización de plataforma de datos
engagement: Proyecto
briefing: Logicalis diseñó una plataforma analítica en Azure para integrar y procesar
  información comercial, operativa y de telemetría de una compañía de suministro de
  agua, con una ingesta aproximada de 180 millones de registros diarios. La solución
  combina almacenamiento en Azure Blob Storage, procesamiento autoescalable con Databricks,
  orquestación mediante Data Factory, explotación en Synapse y acceso operacional
  a través de Cosmos DB. Esto permite analizar patrones de consumo en tiempo real,
  mejorar la monitorización, anticipar el mantenimiento y generar alertas ante consumos
  atípicos.
---

## Contexto y reto de negocio

Una compañía de suministro de agua necesitaba acceder a toda la información de sus clientes, tanto comercial como operacional, para ofrecer nuevos productos y servicios y para mejorar la calidad y la operación del servicio en todos los ámbitos.

## Solución

Logicalis definió una nueva solución analítica basada en Azure (Azure Blob Storage, Azure Files, Synapse, Cosmos DB, Data Factory y Databricks) para la ingesta y el almacenamiento de toda la información originada en los contadores, unos 180 millones de registros al día.

**Arquitectura**

- Recoge los datos de los sistemas comerciales (contadores, contratos, clientes y otros sistemas), de las tramas de telemetría (lecturas, alertas y monitorización) y del DWH de Oracle con SAP.
- Los datos llegan a Azure Blob Storage, organizado en cinco zonas (comercial, tramas, otros, procesamiento y ODS). Los de los sistemas comerciales entran a través de Azure Files y los del DWH de Oracle, a través de Talend.
- El procesamiento se hace en Databricks, con un clúster autoescalable y jobs batch que lanza Azure Data Factory. Data Factory carga además el ODS y Azure Synapse Analytics, que hace de DWH.
- Los jobs de Databricks escriben en Azure Cosmos DB, que da servicio al backend, al frontend y a la API desplegados en Azure Kubernetes Service. Synapse alimenta MicroStrategy.
- Azure Key Vault y la autenticación MSI cubren la seguridad, y Azure Monitor, la supervisión. Toda la plataforma tiene entornos de desarrollo, preproducción y producción.

## Valor entregado

- Datos disponibles para analizar en tiempo real los patrones de consumo de los clientes.
- Monitorización avanzada del consumo de agua.
- Mantenimiento preventivo de los diferentes dispositivos vinculados a la distribución, medición y entrega del agua.
- Alertas por patrones de consumo atípicos.
