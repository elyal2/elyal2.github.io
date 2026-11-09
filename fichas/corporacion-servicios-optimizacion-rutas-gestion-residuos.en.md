---
id: corporacion-servicios-optimizacion-rutas-gestion-residuos
lang: en
title: Route optimisation and waste management for a services corporation
cliente_display: Services corporation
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
importe_label: Platform
anio: 2025
partner:
- Microsoft
practica: Ingeniería y visualización
problema: Operamos a ciegas y las incidencias nos pillan
familia: Modernización de plataforma de datos
engagement: Proyecto
briefing: Logicalis designed and built a scalable data management and analytics platform
  to improve waste collection operations in a Spanish city. The solution integrates
  bin, GPS, weather, sensor and route-optimisation data into a Cloudera Hadoop platform,
  enabling route optimisation, service usage analysis, predictive maintenance and
  alerts for bin capacity and anomalies. Dashboards and operational applications provide
  insights for planners and on-board navigation for field teams.
---

## Context and business challenge

A services corporation needed clear improvements in the operation of a Spanish city's waste collection service. To achieve this, it was looking for a data management platform and a scalable technology framework for future contract roll-outs.

## Solution

Logicalis carried out the study, design and build of the data management platform. The work covered:

- Giving the client a very clear understanding of the possible gaps in its technologies and processes, in order to deploy a suitable technology framework for data management and analysis.
- Advising the client on its data management and analysis strategy, including data ingestion, storage and processing methodologies.
- Building a scalable technology framework for the future roll-out of contracts, adaptable to short-, medium- and long-term needs.

**Architecture**

The platform is deployed on a 7-node Cloudera HDFS cluster in Azure, with Cloudera Gold support. The deployment includes technical design, installation and configuration, and the passwords file.

- Data sources: bin weight and bin information, route GPS, weather data from IBM The Weather Company (annual API subscription), Actility sensors and the infoware route optimisation service, connected through Java APIs (Distromel, Weather, Cisco and infoware).
- Data and models: data storage on Hadoop HDFS, a data model on Cloudera and an analytical model in R, with Hadoop YARN for resource management, Apache ZooKeeper for coordination and Oozie for workflows, plus administration with Hue and Cloudera Management Service.
- Outputs: a route dashboard in Tableau (2 Tableau Creator and 10 Tableau Explorer licences) and, through Java APIs, an infoware on-board navigation system on 20 devices and a Logicalis web application.
- Development phases: a PoC and a phase II that updates the data sources (except weather), data storage, the data model, the analytical model and on-board navigation, and adds the web application as new development.

## Value delivered

- Ability to analyse behaviour patterns in the use of the different waste collection services.
- Advanced monitoring of optimal routes.
- Preventive maintenance of the various connected devices.
- Alerts on bin capacity and anomalies.
