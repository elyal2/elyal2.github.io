---
id: entidad-servicios-municipales-segmentacion-usuarios-parking-entidad
lang: en
title: Parking user segmentation for a municipal services organisation
cliente_display: Municipal services organisation
cliente_publico: false
sector: Sector Público
tecnologia:
- Microsoft Azure
- Azure Data Factory
- Azure Data Lake Storage Gen2
- Delta Lake
- Azure Synapse Analytics
- Azure Machine Learning
- Azure Databricks
- Azure Kubernetes Service
- MLflow
- Anaconda
- RStudio
- Power BI
- Azure Purview
- Azure DevOps
- Azure Key Vault
- Azure Active Directory
- Azure Monitor
- Azure Cost Management and Billing
- Oracle
- Excel
tipo_proyecto: Vertical
importe_label: Vertical
anio: 2025
partner:
- Microsoft
practica: Ingeniería y visualización
problema: Quiero IA pero no sé por dónde empezar
familia: Analítica predictiva y propensión
engagement: Proyecto
briefing: Logicalis implemented an Azure-based data and analytics platform to segment
  municipal parking customers according to their behaviour. Data is ingested and transformed
  through Azure Data Factory and Azure Data Lake Storage Gen2, analysed with Azure
  Machine Learning, and presented through Azure Synapse Analytics and Power BI. The
  solution also provides governed, secure model deployment and enables third parties
  to consume the resulting models.
---

## Context and business challenge

A municipal services organisation brought in Logicalis to implement the first use case identified, focused on user behaviour in the parking area. It needed to segment its customers according to that behaviour.

## Solution

Logicalis deployed the Azure platform needed to support this use case, with the following scope:

- Extraction of the required data from the client's sources and modelling with Azure Data Factory, loading into Azure Data Lake Storage Gen2, and creation of the data models in the various repositories.
- Development of an analytical customer segmentation model with Azure Machine Learning.
- Visualisation in Power BI of the results of applying the model and of its descriptive statistics.

**Architecture**

- Azure Data Factory, a code-free tool that can ingest and transform data from more than 90 data sources, loads data from the relational databases, Oracle and Excel into the bronze layer of Azure Data Lake Storage in Parquet format, and also processes it between the bronze and silver layers. The data is cleansed and unified into a single Delta Lake table in the silver layer, which is partitioned and stored in the gold layer for consumption. From there, it is modelled in an Azure Synapse Analytics datamart for Power BI.
- Data scientists explore the data and look for patterns in an advanced analytics sandbox with access to the storage, which brings together Azure Machine Learning, Azure Databricks, MLflow, Anaconda and RStudio. The segmentation model normalises the data, reduces its dimensionality with PCA and is trained with KMeans++ initialisation, iterating until the centroids stabilise and the algorithm converges.
- The final models are deployed on Azure Kubernetes Service. To apply the model, the data is read from the gold layer with a service account protected by Azure Key Vault. The results of applying the model are loaded into a Delta table and modelled in an Azure Synapse Analytics datamart for display in Power BI.
- Azure Purview, Azure DevOps, Azure Key Vault, Azure Active Directory, Azure Monitor and Azure Cost Management and Billing cover monitoring and governance. Data access is secured with Azure Active Directory and a service account protected by Azure Key Vault, and development uses repositories with continuous integration and continuous deployment (CI/CD).

## Value delivered

- Customers can be segmented by their behaviour in the parking areas, and the model's results can be viewed in a Power BI tab.
- Third parties can use the final models.
- Storing the gold layer in Delta format guarantees atomicity, consistency, isolation and durability (ACID).
- Modelling the data in a datamart ensures a good user experience in Power BI, both for descriptive and advanced analytics and for the model's results.
- The Azure services support collaboration and improve performance, reliability, governance and security.
