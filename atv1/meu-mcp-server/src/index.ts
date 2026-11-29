import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import * as fs from "node:fs/promises";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.resolve(__dirname, "..", "erros-usuario.json");

const CATEGORIAS_PERMITIDAS = [
  "Cloud Architecture",
  "Compute",
  "Storage",
  "Networking",
  "Database",
  "Security & Compliance",
  "Management & Governance",
  "Pricing/Billing",
  "Analytics",
  "Integração de aplicações",
  "Aplicações empresariais",
  "Gerenciamento financeiro da nuvem",
  "Computação",
  "Contêineres",
  "Capacitação de clientes",
  "Banco de dados",
  "Ferramentas do desenvolvedor",
  "Computação de usuário final",
  "Dispositivos móveis e web de frontend",
  "Internet das Coisas (IoT)",
  "Machine Learning",
  "Gerenciamento e governança",
  "Migração e transferência",
  "Redes e entrega de conteúdo",
  "Segurança, identidade e conformidade",
  "Tecnologia sem servidor (Serverless)",
  "Armazenamento",
] as const;

interface RegistroErro {
  questionId: string;
  domain: number;
  category: string;
  erros: number;
  ultimaAtualizacao: string;
}

const server = new McpServer({
  name: "aws-clf-adaptive-mcp",
  version: "1.0.0",
});

server.tool(
  "registrar_e_priorizar_erros",
  "Registra questões erradas pelo usuário no simulado AWS CLF-C02 e retorna o ranking de categorias prioritárias para gerar novas questões de reforço.",
  {
    errosSessao: z
      .array(
        z.object({
          questionId: z
            .string()
            .trim()
            .min(1, "questionId não pode ser vazio")
            .max(30, "questionId excede o limite de 30 caracteres")
            .regex(/^[a-zA-Z0-9_-]+$/, "questionId contém caracteres inválidos"),
          domain: z.number().int().min(1).max(4),
          category: z.enum(CATEGORIAS_PERMITIDAS),
        })
      )
      .min(1, "Informe ao menos 1 erro para registrar")
      .max(50, "Limite máximo de 50 registros por chamada"),
  },
  async ({ errosSessao }) => {
    let historico: RegistroErro[] = [];

    try {
      const conteudo = await fs.readFile(DATA_FILE, "utf-8");
      historico = JSON.parse(conteudo);
    } catch {
      historico = [];
    }

    const agora = new Date().toISOString();

    for (const item of errosSessao) {
      const existente = historico.find(
        (h) => h.questionId === item.questionId && h.category === item.category
      );
      if (existente) {
        existente.erros += 1;
        existente.ultimaAtualizacao = agora;
      } else {
        historico.push({
          questionId: item.questionId,
          domain: item.domain,
          category: item.category,
          erros: 1,
          ultimaAtualizacao: agora,
        });
      }
    }

    await fs.writeFile(DATA_FILE, JSON.stringify(historico, null, 2), "utf-8");

    const contagemPorCategoria = new Map<string, { domain: number; totalErros: number }>();
    for (const reg of historico) {
      const atual = contagemPorCategoria.get(reg.category) ?? {
        domain: reg.domain,
        totalErros: 0,
      };
      atual.totalErros += reg.erros;
      contagemPorCategoria.set(reg.category, atual);
    }

    const ranking = Array.from(contagemPorCategoria.entries())
      .map(([category, info]) => ({ category, ...info }))
      .sort((a, b) => b.totalErros - a.totalErros);

    const topPrioridade = ranking[0];

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            {
              status: "sucesso",
              registrosProcessados: errosSessao.length,
              rankingFraquezas: ranking,
              acaoRecomendadaSkill: `Use a skill aws-clf-generator para gerar novas questões focadas na categoria "${topPrioridade.category}" (Domínio ${topPrioridade.domain}), incluindo optionNotes (A-D) e tags <mark>.`,
            },
            null,
            2
          ),
        },
      ],
    };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error("Erro fatal no MCP server:", err);
  process.exit(1);
});
