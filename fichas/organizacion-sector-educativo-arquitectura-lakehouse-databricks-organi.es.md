---
id: organizacion-sector-educativo-arquitectura-lakehouse-databricks-organi
lang: es
title: Arquitectura lakehouse con Databricks para una organización educativa
cliente_display: Organización del sector educativo
cliente_publico: false
sector: Educación
tecnologia:
- Databricks
- Microsoft Azure
- Azure Data Factory
- Azure Data Lake Storage Gen2
- Azure Key Vault
- PostgreSQL
- Power BI
- Azure Monitor
- Microsoft Entra ID
- Excel
tipo_proyecto: Plataforma
importe_label: Plataforma
anio: 2025
partner:
- Microsoft
- Databricks
practica: Gobierno del dato
problema: Mi plataforma de datos es cara, lenta y vieja
familia: Modernización de plataforma de datos
engagement: Proyecto
briefing: Logicalis diseñó e implantó una arquitectura de datos lakehouse en Azure
  para una organización del sector educativo, integrando fuentes API, bases de datos
  y ficheros en Azure Data Lake Storage Gen2. La solución incorpora capas Landing,
  Bronze, Silver, Gold y Business, con Databricks para el procesamiento, Data Factory
  para la orquestación, PostgreSQL como capa de consumo y Power BI para la visualización.
  También se habilitaron servicios de seguridad y monitorización mediante Key Vault,
  Microsoft Entra ID y Azure Monitor.
---

## Contexto y reto de negocio

Una organización del sector educativo quería implantar una nueva arquitectura de datos de referencia en la nube, con un stack tecnológico nuevo y homogéneo para toda la organización. Esa arquitectura debía abarcar también la operación, es decir, los sistemas transaccionales que sirven de origen de datos para alimentarla.

## Solución

Logicalis diseñó e implementó una arquitectura de datos con enfoque lakehouse que soporta la ingestión y el procesamiento de datos. Sobre el tenant de Azure que ya tenía la organización se desplegaron los servicios de Azure descritos en la arquitectura de referencia basada en Databricks.

En la arquitectura, los datos de los orígenes (API REST, una base de datos y ficheros TXT) y los ficheros TXT de los usuarios llegan a la capa Landing de Azure Data Lake Storage Gen2, donde están también las capas Bronze y Silver. Databricks, como motor de ingesta, carga las capas Bronze, Silver, Gold y Business. La capa Business está en PostgreSQL y de ella se alimentan Power BI y, por ODBC, el Excel de los usuarios. Azure Monitor, Microsoft Entra ID y Key Vault se integran con Databricks.

**Fase 0**

En la primera etapa se desplegaron estos recursos:

- Key Vault, para la gestión de secretos.
- Storage Account Gen2, como data lake para almacenar los datos en diferentes capas.
- Data Factory, para la ingestión y transformación de los datos.
- Base de datos PostgreSQL, como capa final a la que se conecta Power BI.
- Power BI, donde se desarrolló un informe de 3 páginas con gráficos y estadísticas.

**Fase 1**

- Se desarrolló un modelo en estrella con capas Landing, Bronze, Silver y Gold para el procesamiento de los datos.
- Se desplegó Databricks para transformar los datos con notebooks, en lugar de los Data Flows de Data Factory que se usaron en la fase 0.
- En esta fase, Data Factory se ocupa siempre de orquestar las ejecuciones de los notebooks de Databricks.
- Se actualizó el cuadro de mando de la fase inicial.

## Valor entregado
