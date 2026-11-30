# AWS CLF-C02 Question Generator Skill

Esta skill orienta o Claude Code a gerar e revisar questões de simulado para a certificação **AWS Certified Cloud Practitioner (CLF-C02)** a partir do guia oficial do exame (`cloud-practitioner-02.pdf` e `reference.md`), garantindo serviços em inglês oficial, cobertura das 19 categorias do escopo e destaque de palavras-chave com `<mark>`.

## Como usar em outro projeto
Copie toda a pasta `aws-clf-generator` para dentro de `.claude/skills/` na raiz do seu repositório e reinicie o Claude Code (`claude`). A skill será carregada automaticamente e disparada ao pedir a criação ou revisão de questões AWS CLF-C02.
