---
id: grupo-internacional-banca-arquitectura-datos-e-implantacion
lang: es
title: Arquitectura de datos e implantación de casos de uso para un grupo bancario
cliente_display: Grupo internacional de banca
cliente_publico: false
sector: Banca y Finanzas
tecnologia:
- Cloudera
- Apache Kafka
- Apache Spark
- R
- Apache Hive
- Apache Impala
- Apache HBase
- Apache Flink
- Apache Sqoop
- Apache Flume
tipo_proyecto: Plataforma
importe_label: Plataforma
anio: 2025
practica: Ingeniería y visualización
familia: Modernización de plataforma de datos
engagement: Squad embebido
briefing: Una entidad bancaria internacional definió e implantó una nueva arquitectura
  y modelo de gobierno de datos para acelerar la transformación hacia metodologías
  ágiles. La solución integró datos de múltiples fuentes mediante tecnologías de ingesta
  batch y en tiempo real, habilitando analítica avanzada y procesamiento de eventos
  sobre Cloudera, Spark, Hive, Impala, Flink y HBase. La colaboración de equipos multidisciplinares
  permitió mejorar el time to market, el compromiso y la productividad.
---

## Contexto y reto de negocio

Un grupo internacional de banca, embarcado en un proceso de transformación organizativa marcado por el empleo de metodologías ágiles, necesitaba una nueva arquitectura de datos y un nuevo modelo de gobierno de datos, e implantar sobre esa arquitectura sus casos de uso.

## Solución

El proyecto de Logicalis con el banco abarcó los siguientes aspectos:

- Consultoría para la definición de la nueva arquitectura de datos y del modelo de gobierno de datos.
- Despliegue de la nueva arquitectura.
- Análisis de requerimientos funcionales.
- Implementación de casos de uso.
- Servicio de operación de la plataforma.
- Mantenimiento evolutivo y preventivo.

El proyecto duró 18 meses y se llevó a cabo con metodología Agile. En la actualidad, consultores expertos de Logicalis colaboran dentro de los escuadrones de Data Management, Big Data y Analytics del banco, totalmente integrados en sus equipos.

**Arquitectura técnica de datos**

- Cloudera integra los datos de cinco orígenes. El backend mainframe (DB2) entra mediante Change Data Capture y Kafka, el data warehouse y el CRM corporativo con Sqoop, los datos no estructurados con Flume y los datos en tiempo real con Kafka.
- Los datos en tiempo real pasan además por Apache Flink, que procesa los eventos en tiempo real y alimenta tanto Cloudera como una base de datos en tiempo real en Apache HBase.
- Sobre Cloudera se generan los modelos analíticos, con Spark y R, y se modelan los datos, con Hive y Cloudera Impala. El modelado de datos alimenta también la base de datos en tiempo real en HBase.

## Valor entregado

- Con la constitución de escuadrones multidisciplinares, el enfoque ágil mejoró el time to market del proyecto, el compromiso de los empleados y la productividad.
