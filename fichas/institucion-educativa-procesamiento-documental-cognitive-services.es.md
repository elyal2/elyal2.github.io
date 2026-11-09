---
id: institucion-educativa-procesamiento-documental-cognitive-services
lang: es
title: Procesamiento documental con Cognitive Services para una institución educativa
cliente_display: Institución educativa
cliente_publico: false
sector: Educación
tecnologia:
- Microsoft Azure
- Azure Form Recognizer
- Power Apps
- SharePoint
- Azure Data Factory
- Azure Data Lake Storage
- Salesforce
tipo_proyecto: MVP/PoC
importe_label: MVP/PoC
anio: 2025
partner:
- Microsoft
practica: Data Science e IA
problema: Nos ahogamos en documentos y papeleo
familia: Inteligencia documental
engagement: Assessment
briefing: Una institución educativa realizó una prueba de tecnología para extraer
  y estructurar información de documentos de admisión almacenados en SharePoint, como
  diplomas, certificaciones y CV. Se evaluaron Azure Form Recognizer y Power Apps
  para comparar sus capacidades de OCR, extracción de entidades, metadatos y automatización,
  almacenando los resultados en formato JSON en Azure Data Lake Storage e integrándolos
  con el DWH. El análisis permitió identificar los documentos que requieren entrenamiento
  adicional y recomendar la alternativa más adecuada.
---

## Contexto y reto de negocio

Una institución educativa recibía durante su proceso de admisión gran cantidad de documentos (diplomas, certificaciones, CV, etc.), que guardaba sin tratar en su gestor documental (SharePoint), y quería extraer valor de ellos para mejorar sus procesos actuales.

## Solución

Tras un amplio análisis, Logicalis eligió dos opciones de Microsoft (Azure Form Recognizer y Power Apps) por ser las que mejor se ajustaban a las necesidades, según el nivel de extracción de entidades, metadatos y datos y la automatización del proceso.

- Azure Form Recognizer: solución potente, que permite usar varios servicios, incluso modelos de IA personalizables, con grandes capacidades de extracción, transformación y carga mediante API.
- Power Apps: solución genérica que permite extraer datos mediante OCR.

El trabajo se centró en una prueba de tecnología con ambas soluciones, que analizó en profundidad las fuentes de origen y los datos y metadatos que extrae cada una en formato semiestructurado (JSON), así como el grado de automatización de cada herramienta para obtener los datos.

En la arquitectura, los documentos de SharePoint pasan por Azure Form Recognizer (OCR) o por Power Apps, que devuelven los datos en JSON. Esos ficheros JSON (por ejemplo, los del CV y del documento de identidad de cada alumno) se guardan en la zona raw de Azure Data Lake Storage, y Azure Data Factory conecta el data lake con el DWH, dentro de un conjunto de sistemas que incluye también Salesforce, el ERP y el CRM.

## Valor entregado

La prueba de tecnología aportó:

- La identificación de los ficheros de origen que necesitan modelos analíticos con entrenamiento adicional para obtener los datos requeridos.
- Los pros y contras de ambas soluciones de Microsoft y una recomendación.
