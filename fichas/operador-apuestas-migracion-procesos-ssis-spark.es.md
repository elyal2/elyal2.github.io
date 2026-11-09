---
id: operador-apuestas-migracion-procesos-ssis-spark
lang: es
title: Migración de procesos SSIS a Spark para un operador de apuestas
cliente_display: Operador de apuestas
cliente_publico: false
sector: Juego y Apuestas
tecnologia:
- Microsoft Azure
- Databricks
- Apache Spark
- SQL Server
- SQL Server Integration Services
- Azure Blob Storage
- Power BI
- Microsoft Dynamics 365
- Playtech BGT Sports
- BGT
tipo_proyecto: Plataforma
importe_label: Plataforma
anio: 2025
partner:
- Microsoft
- Databricks
practica: Ingeniería y visualización
problema: Mi plataforma de datos es cara, lenta y vieja
familia: Modernización de plataforma de datos
engagement: Proyecto
briefing: Logicalis colaboró en la migración integral del entorno heredado de apuestas
  deportivas desde SQL Server, SSIS y AAS hacia Microsoft Azure con Databricks. Los
  procesos SSIS se transformaron a Spark y se implementó una arquitectura medallion
  con tablas Delta en Azure Blob Storage, integrando datos de distintas fuentes y
  publicándolos en Power BI Service. La solución aportó mayor flexibilidad, escalabilidad
  y rendimiento, además de reducir el gasto de capital.
---

## Contexto y reto de negocio

Un operador de apuestas tenía todo el entorno de su negocio de apuestas deportivas sobre una infraestructura heredada on-premises con SQL Server, SSIS y AAS. Necesitaba migrar ese entorno completo a la nube.

## Solución

Logicalis colaboró con el cliente en la migración de todo el sistema heredado del negocio de apuestas deportivas a un entorno cloud en Microsoft Azure, gestionado con Databricks. Los procesos de SSIS se migraron a Spark.

Fue el primer proyecto migrado a la arquitectura corporativa de Databricks, como paso previo a la puesta en marcha de una nueva iniciativa del cliente.

**Arquitectura de la solución**

- Databricks, con su capa medallion, carga e ingiere los datos de BGT, Playtech BGT Sports y Microsoft Dynamics 365.
- Desde Databricks, los datos se almacenan en tablas Delta en Azure Blob Storage.
- Desde Databricks, los datos se publican en Power BI Service para los usuarios de negocio.

## Valor entregado

- Mayor flexibilidad
- Mayor escalabilidad
- Mejor rendimiento en las cargas de datos
- Reducción del capex
