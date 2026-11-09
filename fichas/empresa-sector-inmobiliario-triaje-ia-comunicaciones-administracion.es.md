---
id: empresa-sector-inmobiliario-triaje-ia-comunicaciones-administracion
lang: es
title: Triaje con IA de comunicaciones de la Administración para una inmobiliaria
cliente_display: Empresa del sector inmobiliario
cliente_publico: false
sector: Inmobiliario
tecnologia:
- AWS
- Amazon Bedrock
- Amazon S3
- Amazon SQS
- AWS Lambda
- Amazon Textract
- Amazon CloudWatch
- Amazon API Gateway
- AWS Cost Explorer
- PostgreSQL
- Grafana
tipo_proyecto: Vertical
importe_label: Vertical
anio: 2025
partner:
- AWS
practica: Data Science e IA
problema: Nos ahogamos en documentos y papeleo
familia: Inteligencia documental
engagement: Proyecto
briefing: Se optimizó el triaje de comunicaciones con las Administraciones Públicas
  mediante una solución documental automatizada en AWS. El proceso incorpora texto
  indexable, clasifica documentos, extrae datos estructurados y evalúa la calidad
  de la información mediante funciones serverless y modelos de lenguaje. La trazabilidad,
  los cuadros de mando y la aplicación web facilitan el control operativo y mejoran
  la toma de decisiones.
---

## Contexto y reto de negocio

Uno de nuestros clientes del sector inmobiliario tenía un reto clave en la gestión eficiente de sus comunicaciones con las Administraciones Públicas. Los documentos llegaban por múltiples canales (correo certificado y email, entre otros) y, aunque se digitalizaban con un escáner OCR de alta calidad y se almacenaban mediante SFTP, carecían de una capa de texto que permitiera buscarlos y procesarlos con agilidad.

Nos pidieron evaluar y optimizar su proceso de triaje de comunicaciones para lograr una gestión más estructurada y eficiente.

## Solución

Para maximizar el valor del proceso y agilizar la gestión documental, implementamos una solución basada en tres procesos clave.

- Incorporación de una capa de texto a los documentos digitales para su indexación y búsqueda eficiente.
- Análisis automatizado y clasificación inteligente de documentos según su tipología.
- Extracción de datos clave y volcado en ficheros estructurados según las necesidades de negocio.

Además, desarrollamos un frontal web que ofrece una visualización clara, intuitiva y accesible de la información.

**Arquitectura en AWS**

Los documentos se copian a Amazon S3 y un evento los pone en una cola de Amazon SQS. Una primera función AWS Lambda calcula el MD5 del fichero y comprueba en la base de datos que no se haya tratado antes. Las siguientes extraen el texto con Amazon Textract y lo guardan en una carpeta nueva, identifican la tipología del documento y, si hace falta, extraen los campos estructurados. Estas funciones analizan también la calidad del texto, no solo su contenido, y para todo se apoyan en los LLM disponibles en Amazon Bedrock.

Todas las funciones dejan trazabilidad en la base de datos y mediante eventos que se capturan para usarlos después. Amazon CloudWatch recoge esos eventos y alimenta un cuadro de mando de Grafana, y la información se explota en una pequeña aplicación web de negocio y en una tabla de alarmas con KPI técnicos.

## Valor entregado

- Procesos más rápidos y automatizados.
- Acceso inmediato a la información relevante.
- Mayor trazabilidad y control documental.
- Gestión y toma de decisiones optimizadas.
