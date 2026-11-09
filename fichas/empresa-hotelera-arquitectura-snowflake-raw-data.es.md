---
id: empresa-hotelera-arquitectura-snowflake-raw-data
lang: es
title: Arquitectura Snowflake con Raw Data Vault para una empresa hotelera
cliente_display: Empresa hotelera
cliente_publico: false
sector: Turismo y Hostelería
tecnologia:
- Snowflake
- Snowpark
- Snowpipe
- Apache Kafka
- Azure Event Hubs
- Qlik
tipo_proyecto: Plataforma
importe_label: Plataforma
anio: 2025
partner:
- Snowflake
practica: Gobierno del dato
problema: Mi plataforma de datos es cara, lenta y vieja
familia: Modernización de plataforma de datos
engagement: Proyecto
briefing: Logicalis diseñó e implementó una arquitectura corporativa de datos basada
  en Snowflake para impulsar la estrategia data driven de una empresa hotelera. La
  solución integra datos por lotes procedentes de tres orígenes mediante data lakes,
  un DWH y data marts, utilizando Snowpark y un modelo Raw Data Vault. Además, se
  proporcionó formación y acompañamiento al equipo técnico para que pudiera asumir
  el mantenimiento de la plataforma.
---

## Contexto y reto de negocio

Una empresa hotelera quería implantar una nueva arquitectura de datos corporativa que impulsara la estrategia «data driven» de la organización.

Su departamento técnico quería encargarse por sí mismo del mantenimiento de la nueva arquitectura, pero no conocía este tipo de arquitecturas.

## Solución

Logicalis diseñó una arquitectura de datos específica para el cliente, basada en Snowflake, y la implementó empezando por la extracción de datos de 3 orígenes diferentes.

Para cada origen de datos se implementaron un data lake, un DWH (data warehouse) y un IM (information mart) específicos. Los datos se extraen por lotes (batch) y Snowpark los lleva al data lake y, de ahí, al DWH, que alimenta los data marts. Para el modelo de datos se utilizó Raw Data Vault (RDV).

Logicalis dio además formación y acompañamiento al departamento técnico del cliente para que pudiera encargarse él mismo del mantenimiento.

## Valor entregado
