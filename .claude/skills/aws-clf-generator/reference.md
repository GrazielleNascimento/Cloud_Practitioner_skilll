# Referência Oficial: Guia do Exame AWS Certified Cloud Practitioner (CLF-C02)

Fonte primária: [cloud-practitioner-02.pdf](cloud-practitioner-02.pdf) (Versão 2026).

## Ponderação dos 4 Domínios
- **Domínio 1: Conceitos da nuvem (24%)** — Benefícios da nuvem, AWS Well-Architected Framework, AWS CAF, estratégias de migração e aspectos econômicos (CapEx vs OpEx, dimensionamento correto, BYOL).
- **Domínio 2: Segurança e conformidade (30%)** — Modelo de Responsabilidade Compartilhada, governança/conformidade, gerenciamento de acesso (IAM, MFA, Root User, menor privilégio) e proteção de recursos.
- **Domínio 3: Tecnologia e serviços da nuvem (34%)** — Métodos de implantação (Console, CLI, SDK, IaC), Infraestrutura Global (Regiões, AZs, Edge Locations) e serviços por categoria.
- **Domínio 4: Cobrança, preços e suporte (12%)** — Modelos de compra EC2 (On-Demand, Reserved, Spot, Savings Plans, Dedicated), ferramentas de custos e planos do AWS Support (Basic, Developer, Business Support+, Enterprise Support, Unified Operations).

---

## Serviços da AWS DENTRO do Escopo (Nomes Oficiais em Inglês)

Use obrigatoriamente estes nomes em inglês nas questões e alternativas:

1. **Analytics:** `Amazon Athena`, `Amazon EMR`, `AWS Glue`, `Amazon Kinesis`, `Amazon OpenSearch Service`, `Amazon QuickSight`, `Amazon Redshift`
2. **Integração de aplicações:** `Amazon EventBridge`, `Amazon Simple Notification Service (Amazon SNS)`, `Amazon Simple Queue Service (Amazon SQS)`, `AWS Step Functions`
3. **Aplicações empresariais:** `Amazon Connect`, `Amazon Simple Email Service (Amazon SES)`
4. **Gerenciamento financeiro da nuvem:** `AWS Budgets`, `AWS Cost and Usage Report (CUR)`, `AWS Cost Explorer`, `AWS Marketplace`, `AWS Pricing Calculator`
5. **Computação:** `AWS Batch`, `Amazon EC2`, `AWS Elastic Beanstalk`, `Amazon Lightsail`, `AWS Outposts`
6. **Contêineres:** `Amazon Elastic Container Registry (Amazon ECR)`, `Amazon Elastic Container Service (Amazon ECS)`, `Amazon Elastic Kubernetes Service (Amazon EKS)`
7. **Capacitação de clientes:** `AWS Support`, `AWS Knowledge Center`, `AWS re:Post`, `AWS Trusted Advisor`, `AWS Health Dashboard`
8. **Banco de dados:** `Amazon Aurora`, `Amazon DocumentDB`, `Amazon DynamoDB`, `Amazon ElastiCache`, `Amazon Neptune`, `Amazon RDS`
9. **Ferramentas do desenvolvedor:** `AWS CLI`, `AWS CodeBuild`, `AWS CodePipeline`, `AWS X-Ray`
10. **Computação de usuário final:** `Amazon AppStream 2.0`, `Amazon WorkSpaces`, `Amazon WorkSpaces Secure Browser`
11. **Dispositivos móveis e web de frontend:** `AWS Amplify`
12. **Internet das Coisas (IoT):** `AWS IoT Core`
13. **Machine Learning:** `Amazon Comprehend`, `Amazon Lex`, `Amazon Polly`, `Amazon Q`, `Amazon Rekognition`, `Amazon SageMaker AI`, `Amazon Textract`, `Amazon Transcribe`, `Amazon Translate`
14. **Gerenciamento e governança:** `AWS Auto Scaling`, `AWS CloudFormation`, `AWS CloudTrail`, `Amazon CloudWatch`, `AWS Compute Optimizer`, `AWS Config`, `AWS Control Tower`, `AWS Health Dashboard`, `AWS License Manager`, `AWS Management Console`, `AWS Organizations`, `AWS Service Catalog`, `Service Quotas`, `AWS Systems Manager`, `AWS Trusted Advisor`, `AWS Well-Architected Tool`
15. **Migração e transferência:** `AWS Application Discovery Service`, `AWS Application Migration Service`, `AWS Database Migration Service (AWS DMS)`, `Migration Evaluator`, `AWS Migration Hub`, `AWS Schema Conversion Tool (AWS SCT)`
16. **Redes e entrega de conteúdo:** `Amazon API Gateway`, `Amazon CloudFront`, `AWS Direct Connect`, `AWS Global Accelerator`, `AWS PrivateLink`, `Amazon Route 53`, `AWS Transit Gateway`, `Amazon VPC`, `AWS VPN`, `AWS Site-to-Site VPN`, `AWS Client VPN`, `Elastic Load Balancing (ELB)`, `Internet Gateway`, `NAT Gateway`, `Network ACL`, `Security Group`
17. **Segurança, identidade e conformidade:** `AWS Artifact`, `AWS Certificate Manager (ACM)`, `AWS CloudHSM`, `Amazon Cognito`, `Amazon Detective`, `AWS Directory Service`, `AWS Firewall Manager`, `Amazon GuardDuty`, `AWS Identity and Access Management (IAM)`, `AWS IAM Identity Center`, `Amazon Inspector`, `AWS Key Management Service (AWS KMS)`, `Amazon Macie`, `AWS Resource Access Manager (AWS RAM)`, `AWS Secrets Manager`, `AWS Security Hub`, `AWS Shield`, `AWS WAF`
18. **Tecnologia sem servidor (Serverless):** `AWS Fargate`, `AWS Lambda`
19. **Armazenamento:** `AWS Backup`, `Amazon Elastic Block Store (Amazon EBS)`, `Amazon Elastic File System (Amazon EFS)`, `AWS Elastic Disaster Recovery`, `Amazon FSx`, `Amazon S3`, `Amazon S3 Glacier`, `AWS Storage Gateway`, `EC2 Instance Store`

---

## Serviços FORA do Escopo (NÃO cobrar como resposta correta)
Conforme o guia CLF-C02, não crie questões exigindo conhecimento destes serviços:
`Amazon AppFlow`, `AWS Clean Rooms`, `Amazon MSK`, `AWS AppFabric`, `Amazon WorkDocs`, `AWS Copilot`, `AWS Wavelength`, `AWS Billing Conductor`, `Amazon Keyspaces`, `Amazon MemoryDB`, `AWS AppConfig`, `AWS Application Composer`, `AWS CodeArtifact`, `AWS CodeDeploy`, `Amazon CodeGuru`, `AWS CloudShell`, `AWS Device Farm`, `Amazon GameLift`, `AWS IoT Greengrass`, `Amazon Fraud Detector`, `Amazon Personalize`, `AWS Chatbot`, `Amazon Interactive Video Service (IVS)`, `AWS Transfer Family`, `AWS Cloud Map`, `Amazon VPC Lattice`, `AWS Network Firewall`, `AWS RoboMaker`, `Amazon FSx for Lustre`.
