---
id: empresa-sector-energetico-solucion-power-bi-azure
lang: es
title: Solución de Power BI en Azure para una empresa del sector energético
cliente_display: Empresa del sector energético
cliente_publico: false
sector: Energía y Utilities
tecnologia:
- Microsoft Azure
- Power BI
- PostgreSQL
- Azure Data Factory
- Azure SQL
- Azure ExpressRoute
tipo_proyecto: Plataforma
importe_label: Plataforma
anio: 2025
partner:
- Microsoft
practica: Ingeniería y visualización
problema: Mi plataforma de datos es cara, lenta y vieja
familia: Business Intelligence y planificación
engagement: Proyecto
briefing: Se implementó una arquitectura en Microsoft Azure que replica la base de
  datos PostgreSQL on-premises y utiliza Azure Data Factory para cargar los datos
  en Azure SQL Server, desde donde se alimentan cuadros de mando en Power BI. Al realizar
  la ingesta sobre la réplica, se evita afectar la operación del negocio y se mejora
  la visualización de la información del ERP para facilitar la toma de decisiones.
---

## Contexto y reto de negocio

Una empresa del sector energético necesitaba integrar sus cuadros de mando en un entorno SaaS de Azure para poder usar las capacidades avanzadas de Power BI.

Sus datos de origen estaban en una base de datos PostgreSQL on-premises y la operación del negocio no podía verse afectada.

## Solución

- Implementación de una solución basada en Microsoft Azure que mantiene una réplica de las fuentes de datos. La base de datos PostgreSQL on-premises (nodo maestro) tiene su nodo réplica en Azure, conectado mediante VPN o ExpressRoute.
- Ingesta de los datos desde las fuentes, a través de la réplica, hasta una base de datos Azure SQL Server mediante Azure Data Factory.
- Desarrollo de un cuadro de mando en Power BI, alimentado desde la base de datos SQL Server, que toma como base los informes originales del sistema ERP.

## Valor entregado

- La ingesta se hace desde la réplica, así que la operación del negocio no se ve afectada.
- Las principales áreas de negocio cuentan con un cuadro de mando para la toma de decisiones.
- El cuadro de mando mejora la visualización de los datos de los informes originales del sistema ERP y aprovecha las capacidades de Power BI.
