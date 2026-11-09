---
id: organismo-publico-video-vod
lang: en
title: VOD Platform for a Public Cultural Organisation
cliente_display: Public Cultural Organisation
cliente_publico: false
sector: Sector Público
tecnologia:
- AWS
- Amazon S3
- Amazon S3 Glacier
- AWS Lambda
- AWS CloudFormation
- AWS Step Functions
- AWS Elemental MediaConvert
- Amazon CloudFront
- Amazon DynamoDB
- Amazon EventBridge
tipo_proyecto: MVP/PoC
importe_label: MVP/PoC
anio: 2025
partner:
- AWS
bu: Cloud & Managed Services
practica: Data Apps
problema: Mi plataforma de datos es cara, lenta y vieja
familia: Modernización de plataforma de datos
engagement: Assessment
tags:
- Video on demand
- Live streaming
- Serverless architecture
- API-based integration
- Audiovisual lifecycle
- DRM
- Automatic archiving
briefing: A serverless AWS architecture was proposed to extend a visual heritage information
  system with Video on Demand and live-streaming capabilities. The solution combines
  orchestrated ingestion, adaptive transcoding, automated archiving, content distribution,
  metadata integration, and security controls to support scalable audiovisual services.
  The consultancy deliverables would provide the functional and technical foundation,
  testing approach, and implementation roadmap for subsequent execution.
---

## Context and business challenge

A public cultural organisation specialising in the preservation and dissemination of visual heritage operated an information system primarily designed to manage images. The growing incorporation of audiovisual content required the catalogue, ingestion processes and public portals to be adapted for the structured management of video. The challenge was to define a robust solution for Video on Demand and live streaming, integrated with the digital archive and existing systems, while providing control over storage, security, access rights and the platform’s future evolution.

## Solution

A serverless VOD architecture based on managed AWS services was proposed. The workflow covers video upload, orchestration through AWS Step Functions, adaptive transcoding with AWS Elemental MediaConvert, storage of original and derived assets in Amazon S3, and automated archiving in Amazon S3 Glacier. Amazon CloudFront provides content distribution, while AWS Lambda and Amazon EventBridge automate events, validations, alerts and operational tasks. Video metadata would be integrated with the information system through APIs and a NoSQL repository in Amazon DynamoDB. The proposal also includes encryption in transit and at rest, identity and access management through IAM, and the option to apply DRM to rights-protected content. The consultancy phase covers functional analysis, architecture design, data model review, software change definition, test catalogue preparation and implementation roadmap development.

## Value delivered

As this was a consultancy and pre-development definition proposal, the results are expected and remain subject to subsequent implementation. The solution would enable videos to be incorporated into the cultural catalogue while maintaining an adaptive playback experience across different devices and consumption scenarios. It is also expected to improve scalability during events with audience peaks, reduce reliance on local infrastructure through managed services and optimise storage through automated archiving and a pay-as-you-go model. The functional and technical documentation would facilitate subsequent execution, change traceability, structured testing and greater autonomy for the teams responsible for the archive and public portals.
