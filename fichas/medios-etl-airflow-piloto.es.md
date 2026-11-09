---
id: medios-etl-airflow-piloto
lang: es
title: Piloto de modernización de ETLs
cliente_display: Organización de medios
cliente_publico: false
sector: Medios y entretenimiento
tecnologia:
- Apache Airflow
- Apache Spark
- AWS Lambda
- Amazon S3
- Snowflake
- Jenkins
- Amazon DynamoDB
- Amazon ECS
- CloudWatch
- Prometheus
- Jira
- Python
- Scala
- Amazon EMR
- SQL Server
- DataDog
tipo_proyecto: MVP/PoC
importe_label: MVP/PoC
anio: 2025
partner:
- AWS
- Snowflake
bu: Data & AI
practica: Ingeniería y visualización
problema: Operamos a ciegas y las incidencias nos pillan
familia: Modernización de procesos e integración
engagement: Proyecto
tags:
- ETL
- Orquestación de procesos
- CI/CD
- DAG reutilizables
- Observabilidad
- Reintentos automáticos
- Logging estructurado
briefing: Se propone un piloto basado en Apache Airflow para centralizar la orquestación
  de procesos ETL, homogeneizar los reintentos y mejorar la trazabilidad mediante
  logs, métricas y alertas contextualizadas. El flujo contempla la validación de ficheros
  en Amazon S3, su transformación distribuida y la carga final, con despliegues y
  pruebas automatizados mediante CI/CD. Al no haberse ejecutado todavía, los beneficios
  esperados incluyen una menor carga operativa, mayor autonomía de los equipos y la
  reutilización de plantillas para nuevos flujos.
---

## Contexto y reto de negocio

La organización necesitaba validar un nuevo modelo de orquestación y ejecución de procesos ETL que sustituyera una arquitectura fragmentada entre distintos servicios de ejecución, eventos y funciones. El modelo existente presentaba una gestión heterogénea de reintentos, generación de alertas y tickets fuera de contexto, baja trazabilidad de los errores y una elevada carga para los equipos de guardia. Además, el despliegue y las pruebas entre entornos se realizaban de forma manual, dificultando el mantenimiento, la escalabilidad y la autonomía de los equipos de desarrollo. El piloto se plantea sobre un flujo representativo de ingesta de ficheros CSV, normalización, transformación distribuida y carga final en una plataforma analítica.

## Solución

Se propone utilizar Apache Airflow como núcleo común de orquestación, con plantillas reutilizables de DAG adaptadas a las distintas tipologías de flujo ETL. El proceso piloto contempla la validación de ficheros recibidos en Amazon S3, reintentos con backoff y logging contextual, normalización de CSV a Parquet, transformación con Apache Spark ejecutado sobre Amazon EMR o Amazon ECS y carga en Snowflake mediante AWS Lambda o Python. La configuración dinámica del flujo podrá gestionarse desde Amazon DynamoDB o ficheros de configuración, mientras que Jenkins automatizará el despliegue y las pruebas mediante prácticas de CI/CD. La solución incorpora métricas por etapa, logs estructurados, integración con CloudWatch y Prometheus, y creación automatizada de incidencias en Jira ante errores críticos. El diseño también contempla la integración progresiva con alertas existentes y la promoción controlada desde sandbox.

## Valor entregado

Al tratarse de una propuesta de piloto aún no ejecutada, se esperan los siguientes resultados, sujetos a la validación funcional: disponer de un flujo ETL completamente orquestado y automatizado desde Apache Airflow; homogeneizar la gestión de reintentos y reducir las incidencias operativas asociadas a fallos repetitivos; mejorar la trazabilidad mediante logs contextualizados y métricas de duración, volumen procesado y tasa de éxito; y habilitar un modelo de plantillas reutilizables para acelerar la incorporación de nuevos flujos. Asimismo, se espera mejorar la autonomía del equipo de datos y operaciones, facilitar el diagnóstico de errores y establecer un proceso de despliegue más seguro mediante CI/CD y pruebas previas en sandbox.
