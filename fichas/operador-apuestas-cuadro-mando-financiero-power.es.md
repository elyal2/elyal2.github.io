---
id: operador-apuestas-cuadro-mando-financiero-power
lang: es
title: Cuadro de mando financiero en Power BI para un operador de apuestas
cliente_display: Operador de apuestas
cliente_publico: false
sector: Juego y Apuestas
tecnologia:
- Power BI
- Azure Data Factory
- Azure Blob Storage
- Azure SQL
- SAP
tipo_proyecto: Plataforma
importe_label: Plataforma
anio: 2025
partner:
- Microsoft
practica: Ingeniería y visualización
problema: No me fío de mis datos y el regulador aprieta
familia: Business Intelligence y planificación
engagement: Proyecto
briefing: Logicalis centralizó la información contable de P&L de las distintas unidades
  de negocio en un dashboard global de Power BI. La solución automatiza la ingesta
  de ficheros SAP mediante SFTP y Azure Data Factory, almacena copias de respaldo
  en Azure Blob Storage y procesa los datos en Azure SQL. El resultado mejora la estandarización,
  la trazabilidad, la gobernanza y el acceso seguro a la información financiera para
  la toma de decisiones directiva.
---

## Contexto y reto de negocio

En un operador de apuestas, cada unidad de negocio gestionaba de forma individual su dato contable de P&L, por país. La compañía necesitaba unificarlo y centralizarlo en un único sitio para poder hacer comparativas a nivel directivo y mejorar la toma de decisiones.

## Solución

Logicalis desarrolló para el cliente un dashboard global en Power BI que permite visualizar en un único sitio las parametrizaciones de todas las unidades de negocio de la compañía.

- Los ficheros de SAP se cargan en formato .CSV por SFTP.
- Azure Data Factory orquesta la carga y la ingesta.
- Azure Blob Storage almacena los datos y guarda una copia de respaldo de los ficheros .CSV.
- Azure SQL procesa los datos.
- Power BI Service lleva los datos al dashboard, la herramienta de inteligencia financiera que consultan los usuarios de negocio.

## Valor entregado

- Datos como el gasto económico general se consultan con un solo clic.
- Estandarización del P&L al formato corporativo.
- Automatización del proceso.
- Analítica accesible a nivel global (desglose de ingresos, gastos…).
- Acceso restringido por roles, para la seguridad y la protección de la información.
- Trazabilidad completa entre la contabilidad y el P&L.
- Gobernanza del dato y seguridad.
