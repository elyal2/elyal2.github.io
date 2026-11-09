---
id: grupo-hotelero-migracion-etl-entre-entornos
lang: es
title: Migración de ETL entre entornos cloud para un grupo hotelero
cliente_display: Grupo hotelero
cliente_publico: false
sector: Turismo y Hostelería
tecnologia:
- IBM DataStage
- Microsoft Azure
- Oracle Cloud Infrastructure
tipo_proyecto: Plataforma
importe_label: Plataforma
anio: 2025
partner:
- Microsoft
- IBM
practica: Ingeniería y visualización
problema: Mi plataforma de datos es cara, lenta y vieja
familia: Modernización de procesos e integración
engagement: Proyecto
briefing: Se migró por fases IBM DataStage desde OCI a Microsoft Azure, desplegando
  entornos independientes de desarrollo, QA y producción. El proyecto comenzó con
  un MVP en desarrollo, respaldado por una réplica de la base de datos y un plan de
  pruebas para validar el rendimiento, la monitorización y la calidad de los datos.
  La migración permitió optimizar los tiempos de ejecución, los costes operativos
  y el uso de una herramienta crítica para el grupo hotelero.
---

## Contexto y reto de negocio

Un grupo hotelero quería migrar su servidor de IBM DataStage desde la plataforma cloud de Oracle (OCI) a Microsoft Azure, junto con sus entornos de desarrollo, QA y producción, para optimizar el rendimiento de la herramienta.

## Solución

Logicalis realiza la migración por fases. Crea en Microsoft Azure las tres máquinas virtuales que alojan los entornos migrados e inicia un MVP que migra uno de los proyectos existentes y monitoriza su desempeño. Con esos datos y el visto bueno del cliente, elabora un plan de intervención para las siguientes fases, en las que se migra progresivamente el resto de proyectos de desarrollo, QA y producción.

- La migración se inicia con un MVP de uno de los proyectos existentes en el entorno de desarrollo, para no impactar en la producción del cliente.
- Se realiza una réplica de la base de datos de ese entorno, sobre la que trabaja el entorno migrado, para validar la calidad de los datos tras la migración comparándolos con los datos existentes.
- Se diseña un plan de pruebas que sirve de base para las pruebas de carga y para contrastar tanto la calidad y precisión de los datos obtenidos como los datos de la monitorización.

## Valor entregado

- La monitorización de los resultados valida que los tiempos de ejecución y el coste de los procesos son óptimos.
- El despliegue de IBM DataStage en Azure mejoró los costes operativos del cliente.
- Ese despliegue permitió además optimizar el uso de una herramienta clave para el grupo hotelero.
