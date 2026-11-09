---
id: corporacion-servicios-optimizacion-rutas-gestion-residuos
lang: es
title: Optimización de rutas y gestión de residuos para una corporación de servicios
cliente_display: Corporación de servicios
cliente_publico: false
sector: Sector Público
tecnologia:
- Cloudera
- Microsoft Azure
- Tableau
- HDFS
- Hadoop YARN
- Apache ZooKeeper
- Apache Oozie
- Hue
- R
- Java
- The Weather Company
- Actility
- Infoware
- Cisco
- Distromel
tipo_proyecto: Plataforma
importe_label: Plataforma
anio: 2025
partner:
- Microsoft
practica: Ingeniería y visualización
problema: Operamos a ciegas y las incidencias nos pillan
familia: Modernización de plataforma de datos
engagement: Proyecto
briefing: Logicalis diseñó y construyó una plataforma escalable de gestión y análisis
  de datos para optimizar el servicio de recogida de residuos de una ciudad española.
  La solución integra información de contenedores, rutas GPS, meteorología, sensores
  y optimización de recorridos sobre un clúster Hadoop en Azure, con cuadros de mando,
  navegación a bordo y una aplicación web. El proyecto permite analizar patrones de
  uso, optimizar rutas, realizar mantenimiento preventivo y generar alertas de capacidad
  y anomalías.
---

## Contexto y reto de negocio

Una corporación de servicios necesitaba mejoras claras en la operación del servicio de recogida de residuos de una ciudad española. Para ello buscaba una plataforma de gestión de datos y un marco tecnológico escalable para el futuro despliegue de contratos.

## Solución

Logicalis llevó a cabo el estudio, el diseño y la construcción de la plataforma de gestión de datos. El trabajo incluyó:

- Dar al cliente una comprensión muy clara de los gaps que podía tener en sus tecnologías y procesos, para desplegar un marco tecnológico adecuado de gestión y análisis de datos.
- Asesorar al cliente sobre su estrategia de gestión y análisis de datos, incluidas las metodologías de ingesta, almacenamiento y procesamiento de datos.
- Construir un marco tecnológico escalable para el futuro despliegue de contratos, adaptable a las necesidades a corto, medio y largo plazo.

**Arquitectura**

La plataforma se despliega sobre un clúster HDFS de Cloudera de 7 nodos en Azure, con soporte Cloudera Gold. El despliegue incluye el diseño técnico, la instalación y configuración, y el fichero de contraseñas.

- Fuentes de datos: peso e información de los contenedores, GPS de las rutas, meteorología de IBM The Weather Company (suscripción anual a su API), sensores de Actility y el servicio de optimización de rutas de infoware, conectadas con APIs en Java (Distromel, Weather, Cisco e infoware).
- Datos y modelos: almacenamiento en Hadoop HDFS, modelo de datos en Cloudera y modelo analítico en R, con Hadoop YARN para la gestión de recursos, Apache ZooKeeper para la coordinación y Oozie para los flujos de trabajo, y administración con Hue y Cloudera Management Service.
- Salidas: cuadro de mando de rutas en Tableau (2 licencias Tableau Creator y 10 Tableau Explorer) y, a través de APIs en Java, el sistema de navegación a bordo de infoware en 20 dispositivos y una aplicación web de Logicalis.
- Fases de desarrollo: una PoC y una fase II que actualiza las fuentes de datos (salvo la meteorología), el almacenamiento de datos, el modelo de datos, el modelo analítico y la navegación a bordo, y añade la aplicación web como desarrollo nuevo.

## Valor entregado

- Capacidad de análisis de patrones de comportamiento en el uso de los distintos servicios de recogida de residuos.
- Monitorización avanzada de las rutas óptimas.
- Mantenimiento preventivo de los diferentes dispositivos vinculados.
- Alertas de capacidad de los contenedores y de anomalías.
