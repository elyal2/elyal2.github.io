---
id: empresa-telecomunicaciones-gestion-tratamiento-tiempo-real
lang: es
title: Gestión y tratamiento en tiempo real de alertas IoT de estaciones base
cliente_display: Empresa de telecomunicaciones
cliente_publico: false
sector: Telecomunicaciones
tecnologia:
- Confluent
- Confluent Cloud
- Microsoft Azure
- Kafka Streams
- Java
- Spring Boot
- OpenAPI
tipo_proyecto: Plataforma
importe_label: Plataforma
anio: 2025
partner:
- Microsoft
practica: Data Apps
problema: Operamos a ciegas y las incidencias nos pillan
familia: Tiempo real y arquitecturas de eventos
engagement: Proyecto
briefing: Se diseñó un motor de cálculo avanzado para procesar en tiempo real las
  alertas de estaciones base, mantener el estado histórico y correlacionar eventos
  por estación, severidad y categoría. La solución, implementada como microservicio
  Java con Kafka Streams y un motor de reglas, genera triggers accionables, KPIs e
  históricos persistidos para habilitar una detección proactiva, una respuesta de
  baja latencia y una mayor trazabilidad operativa.
---

## Contexto y reto de negocio

Una empresa de telecomunicaciones necesitaba optimizar el protocolo de procesamiento y generación de alertas de su infraestructura de estaciones base, para detectar las incidencias de forma proactiva.

## Solución

Logicalis diseñó un motor de cálculo avanzado para las alertas de las estaciones base, con estas capacidades:

- Procesamiento en tiempo real de los eventos de alerta que genera la infraestructura.
- Gestión de estado: mantiene una ventana con las últimas N alertas del mismo tipo (por estación, severidad y/o categoría).
- Orquestación de la remediación: genera eventos accionables (triggers) que activan los flujos de respuesta y automatización del incidente.
- Generación de KPIs e histórico: calcula y persiste los indicadores clave.

El motor es un microservicio Spring Boot en Java (JDK 1.17), desplegado como artefacto .jar en una máquina virtual de Azure dentro de la intranet. Lee las alarmas de un topic de origen en Confluent Cloud (Dedicated) y las procesa con Kafka Streams y un motor de reglas, que leen y actualizan el histórico y los estados (State Store y Rule State HashMap, persistidos o en memoria). Después publica las alarmas calculadas en un topic de destino, también en Confluent Cloud (Dedicated). Trabaja con eventos JSON y AVRO y expone una API REST definida con OpenAPI 3.

## Valor entregado

- Detección proactiva de incidencias, que asegura la continuidad operativa y la máxima disponibilidad de los activos de red.
- Baja latencia garantizada desde que se detecta la alerta hasta que el evento está disponible para la operación.
- Correlación, deduplicación y análisis de recurrencia de las alertas, gracias a la ventana de estado.
- Trazabilidad temporal, análisis de tendencias y reporting operativo, a partir de los KPIs y el histórico persistidos.
