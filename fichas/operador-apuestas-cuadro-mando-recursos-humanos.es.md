---
id: operador-apuestas-cuadro-mando-recursos-humanos
lang: es
title: Cuadro de mando de recursos humanos en Power BI para un operador de apuestas
cliente_display: Operador de apuestas
cliente_publico: false
sector: Juego y Apuestas
tecnologia:
- Power BI
- Azure Data Factory
- Azure Blob Storage
- Azure SQL
- SharePoint
- Power Automate
- Microsoft Excel
tipo_proyecto: Plataforma
importe_label: Plataforma
anio: 2025
partner:
- Microsoft
practica: Ingeniería y visualización
problema: No me fío de mis datos y el regulador aprieta
familia: Business Intelligence y planificación
engagement: Proyecto
briefing: Logicalis centralizó los costes de personal y presupuestos de las distintas
  unidades de negocio en un dashboard global de Power BI. La solución integra fuentes
  heterogéneas mediante procesos automatizados de ingesta, almacenamiento y transformación,
  proporcionando datos estandarizados, trazables y gobernados. El acceso por roles
  mejora la seguridad y facilita la toma de decisiones directivas.
---

## Contexto y reto de negocio

Un operador de apuestas necesitaba centralizar la información de costes de personal de todas sus unidades de negocio, que cada unidad reportaba por separado y con formatos diferentes. El objetivo era poder hacer comparativas y facilitar la toma de decisiones a nivel directivo.

## Solución

Logicalis desarrolló un dashboard global en Power BI que reúne en un único sitio la comparativa de costes de nóminas y presupuestos de todas las unidades de negocio de la compañía.

**Arquitectura de la solución**

- Origen de datos: los sistemas de nóminas de cada país, distintos entre sí, que alimentan SharePoint (expedientes digitalizados), y los ficheros Excel de cada país.
- Carga e ingesta: Power Automate lleva los ficheros Excel a Azure Blob Storage, con Azure Data Factory como orquestador.
- Almacenamiento: Azure Blob Storage guarda los datos y el respaldo de los ficheros .CSV, y Azure SQL procesa los datos.
- Consumo y visualización: Power BI Service recibe los datos de Azure SQL y publica el cuadro de mando de recursos humanos para los usuarios de negocio.

## Valor entregado

- Una visión unificada y fiable de los costes de personal, que impulsa la agilidad y la calidad en la gestión de recursos humanos.
- Estandarización de los campos clave de nóminas y presupuestos en todos los países.
- Trazabilidad y gobernanza del dato, que garantizan la integridad y la consistencia de la información.
- Automatización de los procesos y de la generación de reportes, que optimiza la eficiencia y reduce errores.
- Acceso restringido por roles, para la seguridad y la protección de la información.
