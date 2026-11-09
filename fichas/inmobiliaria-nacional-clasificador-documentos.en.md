---
id: inmobiliaria-nacional-clasificador-documentos
lang: en
title: Judicial Document Classifier for a Real Estate Organisation
cliente_display: National Real Estate Organisation
cliente_publico: false
sector: Inmobiliario
tecnologia:
- Amazon S3
- Amazon EventBridge
- AWS Lambda
- Tesseract
- Amazon Bedrock
- Claude
- Amazon SQS
- RDS PostgreSQL
- CloudWatch
- Grafana
- Prometheus
- Grafana Alloy
- IAM
- Terraform
- AWS CloudFormation
- Amazon SageMaker
- AWS CodeCommit
tipo_proyecto: Vertical
importe_label: Vertical
anio: 2024
partner:
- AWS
bu: Data & AI
practica: Data Science e IA
problema: Nos ahogamos en documentos y papeleo
familia: Inteligencia documental
engagement: Proyecto
tags:
- Document classification
- OCR
- Generative AI
- few-shot learning
- fine-tuning
- Observability
- Human review
briefing: A production-ready AWS architecture was proposed to automate the classification
  of heterogeneous judicial documents using OCR, generative AI and a decoupled processing
  workflow. The solution was expected to improve scalability, traceability and consistency,
  while enabling business users to review ambiguous cases and providing observability
  for anomaly detection and continuous improvement.
---

## Context and business challenge

A real estate organisation was introducing generative AI capabilities to optimise the processing of judicial documentation. The challenge involved analysing large volumes of heterogeneous documents, including judgments, claims, rulings and communications, received from different sources and in multiple formats. Manual classification was not sufficiently scalable and made it difficult to ensure traceability, review inconclusive documents and identify operational issues at an early stage.

## Solution

A production-ready architecture was designed on AWS, based on a decoupled processing workflow. PDF documents are uploaded to Amazon S3, while Amazon EventBridge triggers the pipeline through AWS Lambda. Tesseract performs OCR extraction and stores the resulting text and metadata for subsequent analysis. Amazon Bedrock exposes a Claude model adapted through prompting and few-shot learning techniques to classify documents into a taxonomy of 33 types, while supporting confidence levels and potential multiple classifications. Results are distributed through Amazon SQS and persisted in RDS PostgreSQL. The solution incorporates AWS IAM for identity and access management, Terraform or AWS CloudFormation for infrastructure as code, and AWS CodeCommit for version control. It is complemented by a web-based review interface and an observability layer integrating CloudWatch, Grafana Alloy, Prometheus and Grafana, including dashboards and alerts.

## Value delivered

As this was a proposed collaboration that had not yet been executed, the results are expressed as expectations. The solution was expected to automate and accelerate the initial classification of judicial documentation, reducing the manual review workload and improving the consistency of the criteria applied. The decoupled architecture would facilitate the processing of large document volumes and progressive scaling, while structured persistence would enable queries and historical tracking. The review interface would give business teams greater autonomy to validate ambiguous or unclassified cases, and observability would support anomaly detection, performance measurement and continuous service improvement.
