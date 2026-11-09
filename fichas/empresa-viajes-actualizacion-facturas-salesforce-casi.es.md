---
id: empresa-viajes-actualizacion-facturas-salesforce-casi
lang: es
title: Actualización de facturas en Salesforce casi en tiempo real
cliente_display: Empresa de viajes
cliente_publico: false
sector: Turismo y Hostelería
tecnologia:
- Confluent
- Kafka Connect
- Salesforce
tipo_proyecto: Plataforma
importe_label: Plataforma
anio: 2025
practica: Data Apps
familia: Tiempo real y arquitecturas de eventos
engagement: Proyecto
briefing: Una empresa del sector viajes necesitaba actualizar la facturación en Salesforce
  prácticamente en tiempo real. La solución utiliza Kafka CDC Connect y Confluent
  para capturar cambios del sistema relacional, intercambiarlos con microservicios
  y distribuirlos a Salesforce y otras aplicaciones, mejorando la sincronización de
  las facturas.
---

## Contexto y reto de negocio

Una empresa de viajes necesitaba actualizar la facturación en Salesforce en tiempo real.

## Solución

**Facturación**

- Kafka CDC Connect captura los cambios de la base de datos relacional (RDBMS) y los envía a Confluent.
- Confluent intercambia datos en ambos sentidos con los microservicios.
- Desde Confluent, los cambios llegan a Salesforce y a otras aplicaciones.

## Valor entregado

- Las facturas se actualizan en Salesforce casi en tiempo real.
