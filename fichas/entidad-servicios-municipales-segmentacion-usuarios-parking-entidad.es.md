---
id: entidad-servicios-municipales-segmentacion-usuarios-parking-entidad
lang: es
title: Segmentación de usuarios de parking para una entidad de servicios municipales
cliente_display: Entidad de servicios municipales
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
briefing: Logicalis implantó en Azure una plataforma de datos y analítica avanzada
  para segmentar a los usuarios según su comportamiento en las zonas de parking. La
  solución integra datos de múltiples orígenes, los procesa en un lago de datos con
  arquitectura por capas, entrena modelos de clustering con Azure Machine Learning
  y publica los resultados en Power BI. La arquitectura incorpora capacidades de gobierno,
  seguridad, monitorización y despliegue continuo, y permite que terceros utilicen
  los modelos finales.
---

## Contexto y reto de negocio

Una entidad de servicios municipales contó con Logicalis para implantar el primer caso de uso identificado, centrado en el comportamiento de los usuarios en la zona de parking. Necesitaba segmentar a sus clientes en función de ese comportamiento.

## Solución

Logicalis desplegó en Azure la plataforma necesaria para dar soporte a este caso de uso, con el siguiente alcance:

- Extracción de los datos necesarios desde los orígenes del cliente y modelado con Azure Data Factory, volcado en Azure Data Lake Storage Gen2 y creación de los modelos de datos en los distintos repositorios.
- Desarrollo de un modelo analítico de segmentación de clientes con Azure Machine Learning.
- Visualización en Power BI de los resultados de la aplicación del modelo y de sus estadísticos descriptivos.

**Arquitectura**

- Azure Data Factory, una herramienta sin código que permite ingestar y transformar datos desde más de 90 orígenes, carga en formato Parquet los datos de las bases de datos relacionales, Oracle y Excel en la capa bronze de Azure Data Lake Storage y también los procesa entre las capas bronze y silver. Los datos se limpian y unifican en una única tabla Delta Lake en la capa silver, que se particiona y se guarda en la capa gold para su explotación. Desde ahí se modelan en un datamart de Azure Synapse Analytics para Power BI.
- Los científicos de datos exploran los datos y buscan patrones en un sandbox de analítica avanzada con acceso al almacenamiento, que reúne Azure Machine Learning, Azure Databricks, MLflow, Anaconda y RStudio. El modelo de segmentación normaliza los datos, reduce su dimensionalidad con PCA y se entrena con inicialización KMeans++, iterando hasta que los centroides se estabilizan y el algoritmo converge.
- Los modelos finales se despliegan en Azure Kubernetes Service. Para aplicar el modelo, los datos se obtienen de la capa gold con una cuenta de servicio protegida por Azure Key Vault. El resultado de aplicar el modelo se carga en una tabla Delta y se modela en un datamart de Azure Synapse Analytics para mostrarlo en Power BI.
- Azure Purview, Azure DevOps, Azure Key Vault, Azure Active Directory, Azure Monitor y Azure Cost Management and Billing cubren la monitorización y el gobierno. El acceso a los datos se asegura con Azure Active Directory y con una cuenta de servicio protegida por Azure Key Vault, y los desarrollos se hacen con repositorios e integración y despliegue continuos (CI/CD).

## Valor entregado

- Permite segmentar a los clientes según su comportamiento en las zonas de parking y ver los resultados del modelo en una pestaña de Power BI.
- Los modelos finales pueden utilizarlos terceros.
- El almacenamiento en formato Delta de la capa gold garantiza atomicidad, consistencia, aislamiento y durabilidad (ACID).
- El modelado en un datamart garantiza una experiencia de usuario correcta en Power BI, tanto en la analítica descriptiva y avanzada como en los resultados del modelo.
- Los servicios de Azure facilitan la colaboración y mejoran el rendimiento, la confiabilidad, la gobernanza y la seguridad.
