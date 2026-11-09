---
id: empresa-hotelera-estudio-competitivo-precios-habitaciones
lang: es
title: Estudio competitivo de precios de habitaciones en tiempo real
cliente_display: Empresa hotelera
cliente_publico: false
sector: Turismo y Hostelería
tecnologia:
- Confluent
tipo_proyecto: Plataforma
importe_label: Plataforma
anio: 2025
practica: Data Apps
familia: Tiempo real y arquitecturas de eventos
engagement: Proyecto
briefing: Una empresa hotelera implementó una solución de análisis en tiempo real
  para comparar los precios de sus habitaciones con los de la competencia. Confluent
  ingiere datos de bases de datos relacionales, APIs y bases de datos NoSQL, mientras
  varios microservicios los enriquecen y analizan; la información resultante se publica
  nuevamente en Confluent y se almacena en una base de datos NoSQL para conservar
  más de siete días de histórico.
---

## Contexto y reto de negocio

Una empresa hotelera necesitaba comparar en tiempo real el precio de sus habitaciones con los precios de la competencia.

## Solución

La solución se apoya en Confluent, que escucha en tiempo real diferentes fuentes de datos: bases de datos relacionales (RDBMS), API y bases de datos NoSQL.

- Varios microservicios consumen los datos de Confluent, hacen operaciones de enriquecimiento y análisis de datos y publican la información resultante de nuevo en Confluent.
- Desde Confluent se actualiza en tiempo real una base de datos NoSQL para las aplicaciones que necesitan más de 7 días de histórico de datos.
- Otras aplicaciones consumen la información directamente de Confluent.

## Valor entregado
