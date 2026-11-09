---
id: operador-telecomunicaciones-correlacion-alarmas-sistemas-comunicacione
lang: es
title: Correlación de alarmas de sistemas y de comunicaciones en una telco
cliente_display: Operador de telecomunicaciones
cliente_publico: false
sector: Telecomunicaciones
tecnologia:
- Microsoft Azure
- Azure Functions
- Azure Data Explorer
- Azure Storage
- OBM
tipo_proyecto: Plataforma
importe_label: Plataforma
anio: 2025
partner:
- Microsoft
practica: Data Science e IA
problema: Operamos a ciegas y las incidencias nos pillan
familia: Observabilidad y AIOps
engagement: Proyecto
briefing: Se desarrolló un proceso basado en Azure Functions y Azure Data Explorer
  para correlacionar alarmas de sistemas y comunicaciones de un operador de telecomunicaciones.
  La solución centraliza y procesa ambos flujos, y ofrece un dashboard para identificar
  relaciones significativas, facilitar el análisis de causas raíz y generar alertas
  tempranas a nivel de aplicaciones.
---

## Contexto y reto de negocio

Un operador de telecomunicaciones necesitaba desvelar las posibles relaciones entre dos tipos de incidencias, las de sistemas y las de comunicaciones, a partir de sus dos flujos de alarmas.

## Solución

Se ha desarrollado un proceso con Azure Functions y Azure Data Explorer que analiza los datos de ambos flujos de alarmas.

- La Function 1 recoge las alarmas y las añade a la Storage Account desde un directorio de alarmas pendientes.
- La Function 2 genera un trigger hacia el directorio de alarmas pendientes de OBM, donde se realiza el procesamiento correspondiente.

Con los datos en Azure Data Explorer, se genera un dashboard que permite visualizarlos con la propia herramienta de Data Explorer.

## Valor entregado

- El proceso permite descubrir conexiones significativas entre los datos de sistemas y los de comunicaciones, y comprender la relación entre ambos.
- Los insights que relacionan ambos flujos de alarmas permiten atacar las causas raíz y generar alertas tempranas a nivel de aplicaciones.
