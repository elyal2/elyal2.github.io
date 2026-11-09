---
id: empresa-utilities-descomposicion-back-end-monolitico
lang: es
title: Descomposición de un back-end monolítico
cliente_display: Empresa de utilities
cliente_publico: false
sector: Energía y Utilities
tecnologia:
- Confluent
- Amazon SNS
tipo_proyecto: Plataforma
importe_label: Plataforma
anio: 2025
practica: Data Apps
problema: Mi plataforma de datos es cara, lenta y vieja
familia: Tiempo real y arquitecturas de eventos
engagement: Proyecto
briefing: Logicalis descompuso el back-end monolítico de una empresa de utilities
  para reducir su complejidad, mejorar la escalabilidad y minimizar el impacto de
  los cambios sobre las aplicaciones existentes. Las consultas SQL publican los datos
  en un tópico SNS, que los distribuye mediante colas a las aplicaciones consumidoras,
  reduciendo duplicidades y el consumo de recursos.
---

## Contexto y reto de negocio

Una empresa de utilities tenía un back-end monolítico con una lógica compleja y un modelo general y difícil de escalar, y necesitaba descomponerlo.

- Modificar el monolito podía tener impacto en las aplicaciones.
- El periodo de análisis era muy tedioso.
- Con cada nueva aplicación, el monolito crecía duplicando información.
- Era un cuello de botella, con altos consumos de recursos.

## Solución

Logicalis descompuso el back-end monolítico.

- Las consultas SQL del monolito acceden a su base de datos y publican los datos en un SNS Topic.
- El SNS Topic alimenta a las aplicaciones a través de una cola.

## Valor entregado
