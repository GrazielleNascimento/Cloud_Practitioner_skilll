---
name: aws-clf-generator
description: Gera questões estilo exame AWS Certified Cloud Practitioner (CLF-C02) com nomes de serviços em inglês e palavras-chave grifadas. Use sempre que criar, revisar ou expandir o banco de questões do jogo AWS.
---

# Regras de Geração de Questões AWS CLF-C02

1. **Idioma Híbrido Oficial:** Enunciados e alternativas em português do Brasil, mantendo todos os nomes de serviços e recursos da AWS em inglês (`Amazon CloudFront`, `AWS IAM`, `Network ACL`, `Amazon SQS`, `Reserved Instances`, `Spot Instances`, `Internet Gateway`, `Amazon EBS`, `Instance Store`).
2. **Palavras-chave Grifadas:** Envolva de 2 a 4 termos decisivos no enunciado com `<mark>...</mark>` para destaque visual.
3. **Cobertura dos 4 Domínios (CLF-C02):**
   - Domínio 1: Conceitos de Nuvem (24%)
   - Domínio 2: Segurança e Conformidade (30%)
   - Domínio 3: Tecnologia e Serviços de Nuvem (34%)
   - Domínio 4: Cobrança, Preços e Suporte (12%)
4. **Formato de Saída:** Cada questão deve conter `id`, `domain`, `category`, `question` (com `<mark>`), `options` (A, B, C, D), `correctAnswer`, `explanation` e `optionNotes`.
5. **Notas por Alternativa:** `optionNotes` tem uma entrada para cada letra (A–D). Cada nota começa com "Correta." ou "Errada." e explica o motivo, citando o conceito certo ou o que a alternativa realmente faz.
