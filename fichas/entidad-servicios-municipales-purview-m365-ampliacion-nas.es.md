---
id: entidad-servicios-municipales-purview-m365-ampliacion-nas
lang: es
title: Purview M365 con ampliación a NAS en una entidad de servicios municipales
cliente_display: Entidad de servicios municipales
cliente_publico: false
sector: Sector Público
tecnologia:
- Microsoft Purview
- Microsoft 365 E5 Compliance
- Microsoft Purview Information Protection
- Exchange
- SharePoint
- Microsoft Teams
- Windows Server
- SQL Server
- Azure AD
- AIP Unified Labeling Client
tipo_proyecto: Plataforma
importe_label: Plataforma
anio: 2025
partner:
- Microsoft
practica: Gobierno del dato
problema: No me fío de mis datos y el regulador aprieta
familia: Gobierno del dato, seguridad y compliance
engagement: Proyecto
briefing: Una entidad de servicios municipales evaluó e implementó las capacidades
  de Microsoft Purview M365 E5 Compliance para impulsar su iniciativa de gobierno
  y protección del dato. Se configuraron funcionalidades de descubrimiento, búsqueda
  de contenido, DLP, Insider Risk Management y Communication Compliance en Exchange,
  SharePoint y Teams. Posteriormente, la solución se amplió a una NAS mediante el
  despliegue de Purview Information Protection scanner, permitiendo analizar archivos,
  aplicar políticas de etiquetado y revisar los resultados obtenidos.
---

## Contexto y reto de negocio

Una entidad de servicios municipales quería arrancar su iniciativa de gobierno del dato y necesitaba conocer las capacidades que le ofrecía Microsoft Purview M365 E5 Compliance para hacerlo.

## Solución

Logicalis evaluó las capacidades de Microsoft Purview M365 E5 Compliance y analizó el conjunto de sus módulos.

**Fase 1 · Data Security Engagement**

- Módulo 1
  - Visión general de Microsoft Purview.
  - Content Explorer.
  - Content Search y creación de búsquedas en Exchange y SharePoint para obtener evidencias.
- Módulo 2
  - Implementación de Data Loss Prevention (DLP).
  - Creación de las políticas necesarias para obtener evidencias en Exchange y Teams.
- Módulo 3
  - Implementación del módulo Insider Risk Management (IRM).
  - Creación de las políticas necesarias para obtener evidencias.
- Módulo 4
  - Implementación del módulo Communication Compliance.
  - Creación de las políticas necesarias para obtener evidencias.

**Fase 2 · Ampliación a NAS**

Una vez establecido este modelo de colaboración, una segunda fase activó Content Explorer y Activity Explorer sobre los archivos de una NAS.

- Módulo 1
  - Despliegue del plugin Microsoft Purview Information Protection scanner como servicio en un Windows Server.
  - Instalación y configuración de una base de datos SQL Server que sirve de repositorio de los resultados (outputs) que genera el agente.
- Módulo 2
  - Análisis de los requisitos previos de instalación y, a continuación, configuración de la cuenta de servicio de Purview Information Protection scanner.
  - Activación de la base de datos de configuración de Purview Information Protection scanner e instalación de AIP Unified Labeling Client.
  - Obtención del token de Azure AD para Purview Information Protection scanner.
  - Activación del preetiquetado de confidencialidad y de las políticas de etiquetado (On-premises Automated Discovery).
  - Revisión de los outputs y análisis de los resultados.

## Valor entregado

- Una vez desplegados y configurados, los módulos de Microsoft Purview M365 E5 Compliance facilitan y simplifican la mejora del gobierno y de la calidad de los datos.
