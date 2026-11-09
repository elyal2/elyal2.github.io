---
id: grupo-hotelero-migracion-etl-entre-entornos
lang: en
title: ETL migration between cloud environments for a hotel group
cliente_display: Hotel group
cliente_publico: false
sector: Turismo y Hostelería
tecnologia:
- IBM DataStage
- Microsoft Azure
- Oracle Cloud Infrastructure
tipo_proyecto: Plataforma
importe_label: Platform
anio: 2025
partner:
- Microsoft
- IBM
practica: Ingeniería y visualización
problema: Mi plataforma de datos es cara, lenta y vieja
familia: Modernización de procesos e integración
engagement: Proyecto
briefing: A hotel group migrated its IBM DataStage platform and development, QA, and
  production environments from OCI to Microsoft Azure through a phased approach. The
  initiative began with an MVP in development, supported by a replicated database,
  structured testing, and performance monitoring before progressively migrating the
  remaining projects. The migration improved execution performance, data validation,
  and operating cost efficiency.
---

## Context and business challenge

A hotel group wanted to migrate its IBM DataStage server from Oracle's cloud platform (OCI) to Microsoft Azure, together with its development, QA and production environments, to optimise the tool's performance.

## Solution

Logicalis carries out the migration in phases. In Microsoft Azure, it creates the three virtual machines that host the migrated environments and launches an MVP that migrates one of the existing projects and monitors its performance. With that data and the client's approval, it draws up an action plan for the subsequent phases, in which the remaining development, QA and production projects are migrated progressively.

- The migration starts with an MVP of one of the existing projects in the development environment, so as not to affect the client's production.
- A replica of that environment's database is created for the migrated environment to work on, so that data quality can be validated after the migration by comparing the migrated data with the existing data.
- A test plan is designed as the basis for the load tests and for checking the quality and accuracy of the resulting data and reviewing the monitoring data.

## Value delivered

- Monitoring the results confirms that the execution times and the cost of the processes are optimal.
- Deploying IBM DataStage on Azure improved the client's operating costs.
- The deployment also made it possible to optimise the use of a key tool for the hotel group.
