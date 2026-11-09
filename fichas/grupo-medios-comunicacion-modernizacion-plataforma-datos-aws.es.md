---
id: grupo-medios-comunicacion-modernizacion-plataforma-datos-aws
lang: es
title: Modernización de la plataforma de datos en AWS para un grupo de medios
cliente_display: Grupo de medios de comunicación
cliente_publico: false
sector: Medios y entretenimiento
tecnologia:
- AWS
- Amazon VPC
- Amazon S3
- AWS Lambda
- AWS Glue
- Amazon Redshift
- Amazon RDS
- MySQL
- Windows Server
- Power BI
- IBM Cognos
tipo_proyecto: Plataforma
importe_label: Plataforma
anio: 2025
partner:
- Microsoft
- AWS
practica: Ingeniería y visualización
problema: Mi plataforma de datos es cara, lenta y vieja
familia: Modernización de plataforma de datos
engagement: Proyecto
briefing: Logicalis modernizó la plataforma de BI heredada de un grupo de medios mediante
  una arquitectura cloud-first en AWS. La solución incorpora pipelines para datos
  internos y externos, separación de información sujeta al RGPD y la migración de
  informes y paneles a Power BI, mejorando el rendimiento, la autonomía analítica
  y la capacidad para desarrollar modelos de IA.
---

## Contexto y reto de negocio

Un grupo de medios de comunicación necesitaba renovar su plataforma informativa y adaptarla a su estrategia cloud-first, lo que pasaba por migrar su plataforma de BI heredada, basada en productos on-premises de IBM, a una arquitectura en AWS.

## Solución

Logicalis reconstruyó en la nueva arquitectura el primer proyecto de BI que se migró, el de los informes de audiencia (televisión y plataforma digital) y de ingresos publicitarios. El trabajo incluyó la construcción de pipelines para datos internos y externos (~3 TB/año) y el despliegue de alrededor de 40 informes y paneles.

La arquitectura se despliega en una VPC de AWS, que forma el back-end. Los datos no sujetos al RGPD pasan por tres buckets de Amazon S3 (Landing, Normalized y Transformed). Funciones de AWS Lambda los llevan de Normalized a Transformed y de ahí a Amazon Redshift, y AWS Glue (Crawler y Data Catalog) cataloga la capa Transformed. Los datos sujetos al RGPD siguen un camino aparte, de un bucket de S3 (PreLanding) a Amazon RDS (MySQL).

En el front-end, Power BI sustituye a IBM Cognos como herramienta de consumo y accede a Amazon Redshift y a Amazon RDS por ODBC a través de un gateway sobre Windows Server.

## Valor entregado

- Mejor rendimiento que la infraestructura heredada.
- Ahorro en el coste total de propiedad a largo plazo.
- Autoconsumo por parte del analista.
- Simplicidad para desarrollar modelos de IA.
