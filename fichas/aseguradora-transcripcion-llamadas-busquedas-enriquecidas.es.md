---
id: aseguradora-transcripcion-llamadas-busquedas-enriquecidas
lang: es
title: Transcripción de llamadas y búsquedas enriquecidas para una aseguradora
cliente_display: Aseguradora
cliente_publico: false
sector: Seguros
tecnologia:
- Microsoft Azure
- Azure Cognitive Services (Speech-to-text)
- Azure Cognitive Search
- Azure Functions
- Azure Data Lake Storage
- AWS
- AWS Glue
- AWS Glue Data Catalog
- Amazon S3
- Amazon S3 Glacier
- Amazon Transcribe
- AWS Lambda
- Amazon Elasticsearch Service
tipo_proyecto: Plataforma
importe_label: Plataforma
anio: 2025
partner:
- Microsoft
- AWS
practica: Data Science e IA
problema: Mi plataforma de datos es cara, lenta y vieja
familia: Modernización de plataforma de datos
engagement: Proyecto
briefing: Una aseguradora modernizó el tratamiento de las grabaciones de su call center
  mediante un data lake en la nube, reduciendo significativamente los costes de almacenamiento
  mediante políticas de archivado en frío. La solución incorpora transcripción automática,
  catalogación y búsqueda del contenido, además de permitir futuras capacidades como
  el análisis de sentimiento de las llamadas.
---

## Contexto y reto de negocio

Una aseguradora contaba con un repositorio de archivos de audio, proporcionado por un proveedor de call center, con costes muy elevados por archivo y por tiempo de persistencia. Necesitaba reducir ese coste y aprovechar la información de las llamadas para el negocio.

## Solución

La solución aprovecha el ahorro potencial del almacenamiento en frío del proveedor cloud para procesar esa información y generar insights para el negocio.

**Implementación en Azure**

Logicalis diseñó e implementó un data lake basado en la arquitectura de referencia de Azure, solo con los componentes necesarios y completamente ampliable en funcionalidad.

Los audios llegan desde el entorno local a Data Lake Storage y se archivan en un segundo Data Lake Storage. Unas Azure Functions los pasan por Cognitive Services Speech-to-text, guardan el texto en Data Lake Storage, que también se archiva, y lo llevan a Cognitive Search.

**Implementación en AWS**

Logicalis diseñó e implementó un data lake basado en la arquitectura de referencia de AWS, solo con los componentes necesarios y completamente ampliable en funcionalidad.

Un job de AWS Glue recoge los audios de un servidor FTP, los registra en AWS Glue Data Catalog y los guarda en un bucket de Amazon S3. Amazon Transcribe convierte cada audio en un fichero de texto en un segundo bucket, y el texto pasa a Amazon Elasticsearch Service para buscarlo. Las políticas de ciclo de vida archivan los datos de S3 en S3 Glacier, y el data lake incluye además una función de AWS Lambda.

## Valor entregado

**Implementación en Azure**

- El coste de almacenamiento de los audios se redujo un 28 %.
- Todas las llamadas al call center quedan transcritas con Speech-to-text (Cognitive Services) y el texto resultante se puede buscar con facilidad mediante Cognitive Search.
- El data lake permite añadir el análisis de sentimiento automatizado de cada llamada al call center.

**Implementación en AWS**

- El coste de almacenamiento de los audios se redujo un 48 %.
- Todas las llamadas al call center quedan transcritas con Amazon Transcribe (IA) y el texto resultante se puede buscar con facilidad mediante Elasticsearch.
- El data lake permite añadir el análisis de sentimiento automatizado de cada llamada al call center.
