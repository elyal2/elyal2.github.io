---
id: grupo-hotelero-prediccion-diaria-demanda-grupo
lang: es
title: Predicción diaria de la demanda para un grupo hotelero
cliente_display: Grupo hotelero
cliente_publico: false
sector: Turismo y Hostelería
tecnologia:
- Microsoft Azure
- Azure Machine Learning
- Azure Data Factory
- Azure Blob Storage
- Azure DevOps
- Oracle
tipo_proyecto: Vertical
importe_label: Vertical
anio: 2025
partner:
- Microsoft
practica: Data Science e IA
familia: Analítica predictiva y propensión
engagement: Proyecto
briefing: Logicalis desarrolló una aplicación de previsión de demanda para 25 hoteles
  en España y el Caribe, con granularidad diaria y un horizonte de hasta 90 días.
  La solución utiliza cuatro años de series temporales del DWH Oracle, pipelines de
  datos y MLOps en Azure para entrenar, evaluar y desplegar modelos de machine learning.
  Cada ejecución genera 368 predicciones y mejora la precisión de la ocupación a 30,
  60 y 90 días frente al uso de medias mensuales.
---

## Contexto y reto de negocio

Un grupo hotelero con 25 hoteles en España y el Caribe necesitaba previsiones de demanda con granularidad diaria y un horizonte máximo de 90 días para todos ellos, y encargó a Logicalis el desarrollo de una aplicación para obtenerlas.

Estos hoteles tienen un historial de aproximadamente 4 años y, por la naturaleza del negocio, sus datos están disponibles como series temporales.

## Solución

La aplicación aprovecha esas series temporales para predecir la demanda a partir de los datos del pasado. Se alimenta de un conjunto de datos definido por los especialistas de Logicalis y lee las variables necesarias directamente del data warehouse (DWH) Oracle del grupo.

- Los modelos se alimentan con 4 años de información histórica, tratada previamente y con calidad suficiente para ello.
- En el entrenamiento, Azure Data Factory lleva los datos históricos del data warehouse a Azure Machine Learning, donde se guardan en Azure Blob Storage, se procesan y enriquecen, y con ellos se entrenan y evalúan los modelos. El entrenamiento se gestiona con un pipeline de MLOps en Azure DevOps y los modelos evaluados pasan al registro de modelos (Model Registry).
- En la inferencia, un proceso diario recibe los datos nuevos a través de Azure Data Factory, los procesa y enriquece, carga el mejor modelo del registro, genera las predicciones y devuelve los resultados al data warehouse Oracle.
- Se provisionaron 2 entornos de trabajo y se crearon dos grupos de recursos de Azure.

## Valor entregado

- Cada ejecución genera 368 predicciones para los 25 hoteles.
- Las predicciones de ocupación a 30, 60 y 90 días mejoraron al incorporar una previsión diaria frente a una media de ocupación mensual.
