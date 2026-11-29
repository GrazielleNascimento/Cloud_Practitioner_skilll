# Decisão de Escopo — MCP Server (`aws-clf-adaptive-mcp`)

## 1. Problema Real Resolvido
O projeto **AWS Certified Cloud Practitioner (CLF-C02) Concept Game** utiliza um banco estático de questões (`questions.js`) gerenciado pela skill `aws-clf-generator`. Sem rastreamento de desempenho, o estudante revisa tópicos já dominados com a mesma frequência dos tópicos em que mais erra.

## 2. Tool Única Implementada: `registrar_e_priorizar_erros`
- **Transporte:** `stdio` (execução local isolada, sem exposição de porta de rede).
- **Função:** Recebe os registros de questões erradas na sessão (`questionId`, `domain` de 1 a 4 e `category`), salva de forma incremental em `erros-usuario.json` e retorna:
  1. O ranking atualizado das categorias e domínios com maior número de erros;
  2. A instrução direcionada para a skill `aws-clf-generator` gerar novas questões inéditas (com `optionNotes` A–D e tags `<mark>`) nas categorias prioritárias.

## 3. O que ficou FORA do escopo (Princípio do Menor Privilégio)
- **Sem ferramentas genéricas:** Não expõe leitura/escrita arbitrária de arquivos (`read_file`, `write_file`) nem execução de comandos no sistema operacional.
- **Sem mutação direta no `questions.js`:** O servidor MCP gerencia apenas o estado de aprendizagem (`erros-usuario.json`); a geração das questões permanece controlada pelo Claude Code via skill `aws-clf-generator`.

## 4. Limites de Segurança (OWASP LLM Top 10)
- **Validação Estrita de Schema (Zod):** Rejeita payloads vazios, listas acima de 50 itens por chamada e identificadores fora do padrão `^[a-zA-Z0-9_-]+$` (limite de 30 caracteres).
- **Whitelist Fechada de Categorias:** Aceita exclusivamente as categorias oficiais do projeto (`questions.js` e guia oficial CLF-C02). Qualquer texto livre ou tentativa de *Prompt Injection* no campo `category` é barrada antes de tocar no disco.
- **Prevenção de Path Traversal:** O arquivo `erros-usuario.json` tem caminho fixado internamente via `path.resolve`, sem aceitar caminhos fornecidos pelo usuário.
