---
id: grupo-hotelero-prediccion-diaria-demanda-grupo
lang: en
title: Daily demand forecasting for a hotel group
cliente_display: Hotel group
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
briefing: A hotel group operating across Spain and the Caribbean implemented a demand
  forecasting application using approximately four years of historical time-series
  data from its Oracle data warehouse. Azure-based data engineering and MLOps pipelines
  prepare the data, train and evaluate models, and deliver daily forecasts for horizons
  of up to 90 days back to the warehouse. The solution generates 368 predictions per
  run across 25 hotels and improves occupancy planning at 30, 60, and 90 days compared
  with monthly averages.
---

## Context and business challenge

A hotel group with 25 hotels in Spain and the Caribbean needed demand forecasts with daily granularity and a maximum horizon of 90 days for all of them, and commissioned Logicalis to develop an application to produce them.

These hotels have a history of approximately 4 years and, given the nature of the business, their data is available as time series.

## Solution

The application uses these time series to predict demand from past data. It draws on a dataset defined by Logicalis specialists and reads the required variables directly from the group's Oracle data warehouse (DWH).

- The models are fed with 4 years of historical data, pre-processed and of sufficient quality for the purpose.
- For training, Azure Data Factory moves the historical data from the data warehouse to Azure Machine Learning, where it is stored in Azure Blob Storage, processed and enriched, and used to train and evaluate the models. Training is managed through an MLOps pipeline in Azure DevOps, and the evaluated models go to the Model Registry.
- For inference, a daily job receives new data through Azure Data Factory, processes and enriches it, loads the best model from the registry, generates the predictions and writes the results back to the Oracle data warehouse.
- Two working environments were provisioned and two Azure resource groups were created.

## Value delivered

- Each run generates 368 predictions for the 25 hotels.
- Occupancy predictions at 30, 60 and 90 days improved by incorporating a daily forecast instead of a monthly occupancy average.
