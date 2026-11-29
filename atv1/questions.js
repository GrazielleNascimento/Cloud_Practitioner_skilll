/*
 * Banco de questões — AWS Certified Cloud Practitioner (CLF-C02)
 * Gerado conforme a skill .claude/skills/aws-clf-generator
 *
 * domain: 1 = Conceitos de Nuvem (25 questões)
 *         2 = Segurança e Conformidade (26 questões)
 *         3 = Tecnologia e Serviços de Nuvem (27 questões)
 *         4 = Cobrança, Preços e Suporte (26 questões)
 *
 * "question" é HTML (usa <mark>); "options", "explanation" e "optionNotes" são texto puro.
 * "optionNotes" traz uma nota para cada alternativa, explicando por que ela está certa ou errada.
 */
const QUESTIONS = [

  // ═════════ Domínio 1: Conceitos de Nuvem ═════════

  {
    id: 1,
    domain: 1,
    category: "Cloud Architecture",
    question:
      "Uma loja virtual envia os pedidos do front-end diretamente para um servidor de processamento. Em picos de acesso, o servidor fica sobrecarregado e pedidos são <mark>perdidos</mark>. A empresa quer <mark>desacoplar</mark> os componentes para que possam <mark>escalar de forma independente</mark>, armazenando as mensagens até serem processadas. Qual serviço da AWS atende melhor a esse requisito?",
    options: {
      A: "Amazon CloudFront",
      B: "AWS Direct Connect",
      C: "Amazon SQS",
      D: "Amazon Route 53",
    },
    correctAnswer: "C",
    explanation:
      "O Amazon SQS é uma fila de mensagens totalmente gerenciada que guarda as mensagens até que os consumidores as processem. Ele aplica o princípio de loose coupling: produtor e consumidor escalam de forma independente e nenhum pedido se perde nos picos.",
    optionNotes: {
      A: "Errada. O Amazon CloudFront é uma CDN: entrega conteúdo em cache na borda da rede e não enfileira pedidos.",
      B: "Errada. O AWS Direct Connect é uma conexão de rede dedicada entre o on-premises e a AWS; ele não guarda mensagens.",
      C: "Correta. O Amazon SQS armazena as mensagens até que sejam consumidas, desacoplando o front-end do processamento.",
      D: "Errada. O Amazon Route 53 é um serviço de DNS; resolve nomes para endereços e não armazena pedidos.",
    },
  },
  {
    id: 2,
    domain: 1,
    category: "Cloud Concepts",
    question:
      "Uma startup quer lançar seu produto sem fazer <mark>grandes investimentos iniciais</mark> em servidores e data centers, preferindo <mark>pagar apenas pelo que consumir</mark>. Qual das seis vantagens da computação em nuvem descreve melhor esse benefício?",
    options: {
      A: "Go global in minutes",
      B: "Increase speed and agility",
      C: "Benefit from massive economies of scale",
      D: "Trade fixed expense for variable expense",
    },
    correctAnswer: "D",
    explanation:
      "Trade fixed expense for variable expense: em vez de investir antecipadamente em hardware (CapEx), a empresa paga apenas pelos recursos que consome (OpEx). Isso elimina o investimento inicial e transforma custo fixo em variável.",
    optionNotes: {
      A: "Errada. Go global in minutes trata de alcance mundial em pouco tempo, não do modelo de pagamento.",
      B: "Errada. Increase speed and agility fala de velocidade para inovar e lançar recursos, não de custo inicial.",
      C: "Errada. Economies of scale reduz preços unitários pelo volume agregado da AWS, mas não elimina sozinho o investimento inicial.",
      D: "Correta. A empresa troca o investimento fixo (CapEx) por custo variável (OpEx), pagando pelo que consome.",
    },
  },
  {
    id: 9,
    domain: 1,
    category: "Cloud Architecture",
    question:
      "Uma aplicação precisa continuar <mark>disponível</mark> mesmo se uma <mark>Availability Zone inteira</mark> ficar indisponível. Qual prática de design atende melhor a esse requisito?",
    options: {
      A: "Executar todas as instâncias em uma única Availability Zone com Auto Scaling",
      B: "Replicar o servidor para outra conta AWS",
      C: "Distribuir as instâncias em múltiplas Availability Zones da mesma Region",
      D: "Aumentar o tamanho das instâncias (vertical scaling)",
    },
    correctAnswer: "C",
    explanation:
      "Distribuir a carga em várias Availability Zones isola falhas de data center. Se uma AZ cair, as demais continuam atendendo. Uma conta extra não aumenta a disponibilidade, e escalar verticalmente não resolve falha de zona.",
    optionNotes: {
      A: "Errada. Uma única AZ continua sendo um ponto único de falha, mesmo com Auto Scaling.",
      B: "Errada. Outra conta AWS não garante disponibilidade; a aplicação continua dependendo da mesma zona.",
      C: "Correta. Multi-AZ isola falhas de data center e mantém a aplicação no ar quando uma zona cai.",
      D: "Errada. Vertical scaling aumenta capacidade de uma máquina, mas não protege contra a queda da zona inteira.",
    },
  },
  {
    id: 10,
    domain: 1,
    category: "Cloud Concepts",
    question:
      "Uma empresa quer sair do data center rapidamente, <mark>sem alterar o código</mark> da aplicação, e só depois <mark>otimizar a arquitetura</mark>. Qual estratégia de migração (os 6 Rs) se encaixa melhor?",
    options: {
      A: "Refactor (re-architect)",
      B: "Rehost (lift and shift)",
      C: "Retire",
      D: "Repurchase",
    },
    correctAnswer: "B",
    explanation:
      "Rehost, ou lift and shift, move a aplicação para instâncias na nuvem com mudanças mínimas, ganhando velocidade na migração. Refactor exige reescrever parte do código, Retire desativa a aplicação e Repurchase troca por um SaaS.",
    optionNotes: {
      A: "Errada. Refactor reescreve a aplicação para aproveitar recursos nativos da nuvem, o que demanda mais tempo.",
      B: "Correta. Rehost move a aplicação como está, sem mudar o código, para acelerar a saída do data center.",
      C: "Errada. Retire desativa a aplicação, o que não se aplica a um sistema que precisa continuar rodando.",
      D: "Errada. Repurchase substitui a aplicação por outra, geralmente um SaaS, e não mantém o código atual.",
    },
  },
  {
    id: 11,
    domain: 1,
    category: "Cloud Architecture",
    question:
      "Uma equipe revisa sua carga de trabalho com base no <mark>AWS Well-Architected Framework</mark>. Qual das opções abaixo <mark>não</mark> é um dos seis pilares do framework?",
    options: {
      A: "Operational Excellence",
      B: "Vertical Scalability",
      C: "Cost Optimization",
      D: "Sustainability",
    },
    correctAnswer: "B",
    explanation:
      "Os seis pilares são Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization e Sustainability. Vertical Scalability é um conceito de capacidade, não um pilar.",
    optionNotes: {
      A: "Errada. Operational Excellence é um dos seis pilares do Well-Architected Framework.",
      B: "Correta. Vertical Scalability é um tipo de escalabilidade, não um dos seis pilares do framework.",
      C: "Errada. Cost Optimization é um dos seis pilares do framework.",
      D: "Errada. Sustainability é o pilar que trata do impacto ambiental da carga de trabalho.",
    },
  },
  {
    id: 12,
    domain: 1,
    category: "Cloud Concepts",
    question:
      "Uma equipe quer <mark>implantar apenas o código</mark> da aplicação, <mark>sem gerenciar servidores ou sistemas operacionais</mark>. Qual modelo de serviço de nuvem se encaixa melhor?",
    options: {
      A: "PaaS (Platform as a Service)",
      B: "IaaS (Infrastructure as a Service)",
      C: "On-premises",
      D: "Colocation",
    },
    correctAnswer: "A",
    explanation:
      "No PaaS, a AWS gerencia a infraestrutura, o sistema operacional e o runtime, e o cliente gerencia apenas o código e os dados. No IaaS, como Amazon EC2, o cliente ainda gerencia o sistema operacional.",
    optionNotes: {
      A: "Correta. No PaaS a plataforma cuida de servidores, sistema operacional e runtime; a equipe cuida só do código.",
      B: "Errada. No IaaS o cliente continua gerenciando o sistema operacional, o que a equipe quer evitar.",
      C: "Errada. On-premises significa que a própria empresa gerencia todo o hardware e software.",
      D: "Errada. Colocation é espaço e energia em data center de terceiros; os servidores continuam sendo gerenciados pela empresa.",
    },
  },
  {
    id: 13,
    domain: 1,
    category: "Cloud Architecture",
    question:
      "Um banco de dados relacional precisa de <mark>alta disponibilidade</mark> e <mark>failover automático</mark> entre zonas, sem que a equipe configure a replicação manualmente. Qual opção atende a esse requisito?",
    options: {
      A: "Amazon RDS com implantação Multi-AZ",
      B: "Amazon S3 Standard",
      C: "AWS Snowball",
      D: "Amazon EC2 com Instance Store",
    },
    correctAnswer: "A",
    explanation:
      "O Amazon RDS Multi-AZ mantém uma réplica síncrona em outra Availability Zone e faz o failover automaticamente em caso de falha. O Amazon S3 não é banco relacional e o Instance Store é efêmero.",
    optionNotes: {
      A: "Correta. O RDS Multi-AZ replica os dados de forma síncrona em outra AZ e faz o failover automaticamente.",
      B: "Errada. O Amazon S3 é armazenamento de objetos, não um banco de dados relacional.",
      C: "Errada. O AWS Snowball é um dispositivo físico para migração de grandes volumes de dados, não um banco de dados.",
      D: "Errada. O Instance Store é efêmero: os dados se perdem se a instância falhar, o que contraria o requisito.",
    },
  },
  {
    id: 14,
    domain: 1,
    category: "Cloud Concepts",
    question:
      "Um e-commerce recebe <mark>picos de tráfego</mark> na Black Friday e, depois, <mark>reduz automaticamente a capacidade</mark> para o nível normal. Qual característica da computação em nuvem descreve esse comportamento?",
    options: {
      A: "Durability",
      B: "Elasticity",
      C: "Encryption",
      D: "Global reach",
    },
    correctAnswer: "B",
    explanation:
      "Elasticity é a capacidade de aumentar e diminuir recursos automaticamente conforme a demanda. Durability trata de não perder dados ao longo do tempo, e as outras opções não descrevem o ajuste de capacidade.",
    optionNotes: {
      A: "Errada. Durability é a capacidade de preservar os dados ao longo do tempo, não de ajustar capacidade.",
      B: "Correta. Elasticity é o ajuste automático de capacidade para cima e para baixo conforme a demanda.",
      C: "Errada. Encryption protege dados, mas não tem relação com o ajuste de capacidade.",
      D: "Errada. Global reach diz respeito ao alcance geográfico da infraestrutura, não ao ajuste de capacidade.",
    },
  },
  {
    id: 15,
    domain: 1,
    category: "Cloud Concepts",
    question:
      "Uma empresa precisa manter seus dados <mark>dentro de um país específico</mark> por <mark>exigência regulatória</mark>, mesmo usando serviços globais. Qual conceito da infraestrutura global da AWS deve orientar a escolha?",
    options: {
      A: "AWS Region",
      B: "Edge location",
      C: "Availability Zone",
      D: "AWS Outposts",
    },
    correctAnswer: "A",
    explanation:
      "Cada AWS Region é uma área geográfica isolada. Escolher a Region certa define onde os dados ficam armazenados, o que é a base para atender a exigências de residência de dados.",
    optionNotes: {
      A: "Correta. A Region determina a localização geográfica dos recursos, e por isso é a base para residência de dados.",
      B: "Errada. Edge locations são pontos de cache da CDN; não são a unidade usada para definir onde os dados residem.",
      C: "Errada. Uma Availability Zone é um data center dentro de uma Region, sem definir sozinha o país de residência.",
      D: "Errada. O AWS Outposts leva infraestrutura AWS para o data center do cliente; é uma solução híbrida, e não o conceito de Region que define onde os dados residem.",
    },
  },
  {
    id: 16,
    domain: 1,
    category: "Cloud Concepts",
    question:
      "Uma empresa lançou um produto e <mark>não sabe quantos servidores precisará</mark>. Ela compra capacidade demais e fica com equipamentos ociosos, ou compra de menos e <mark>perde vendas</mark>. Qual vantagem da nuvem resolve esse problema?",
    options: {
      A: "Go global in minutes",
      B: "Stop guessing capacity",
      C: "Benefit from massive economies of scale",
      D: "Stop spending money running and maintaining data centers",
    },
    correctAnswer: "B",
    explanation:
      "Stop guessing capacity: na nuvem é possível provisionar e liberar recursos conforme a demanda real, sem prever a capacidade com meses de antecedência. Isso evita tanto o excesso quanto a falta de servidores.",
    optionNotes: {
      A: "Errada. Go global in minutes trata de alcance mundial rápido, e não do problema de dimensionamento.",
      B: "Correta. A nuvem permite ajustar a capacidade à demanda real, eliminando o palpite sobre quantos servidores comprar.",
      C: "Errada. Economies of scale reduz preços, mas não resolve o problema de prever a capacidade necessária.",
      D: "Errada. Essa vantagem fala de deixar de manter data centers; não trata do dimensionamento de capacidade.",
    },
  },
  {
    id: 17,
    domain: 1,
    category: "Cloud Architecture",
    question:
      "Uma aplicação precisa se <mark>recuperar automaticamente</mark> de falhas de instâncias e manter o serviço funcionando sob <mark>interrupções</mark>. Qual pilar do AWS Well-Architected Framework trata desse requisito?",
    options: {
      A: "Reliability",
      B: "Cost Optimization",
      C: "Sustainability",
      D: "Performance Efficiency",
    },
    correctAnswer: "A",
    explanation:
      "O pilar Reliability trata da capacidade de a carga de trabalho se recuperar de falhas e atender à demanda. Ele inclui práticas como detecção de falhas, failover e Auto Scaling.",
    optionNotes: {
      A: "Correta. Reliability cobre recuperação de falhas, failover e manutenção do serviço sob interrupções.",
      B: "Errada. Cost Optimization foca em eliminar gastos desnecessários, não em recuperação de falhas.",
      C: "Errada. Sustainability trata do impacto ambiental da carga de trabalho.",
      D: "Errada. Performance Efficiency foca em usar recursos de forma eficiente para atender à demanda, não em recuperação.",
    },
  },
  {
    id: 18,
    domain: 1,
    category: "Cloud Concepts",
    question:
      "Uma organização quer um framework da AWS para <mark>planejar a transição para a nuvem</mark> considerando perspectivas como <mark>Business, People, Governance e Security</mark>. Qual framework atende a esse objetivo?",
    options: {
      A: "AWS Well-Architected Framework",
      B: "Shared Responsibility Model",
      C: "AWS Cloud Adoption Framework (AWS CAF)",
      D: "AWS Pricing Calculator",
    },
    correctAnswer: "C",
    explanation:
      "O AWS Cloud Adoption Framework (AWS CAF) organiza a adoção da nuvem em perspectivas, como Business, People, Governance, Platform, Security e Operations. O Well-Architected Framework avalia cargas de trabalho já existentes.",
    optionNotes: {
      A: "Errada. O Well-Architected Framework avalia cargas de trabalho já existentes com base em seis pilares técnicos.",
      B: "Errada. O Shared Responsibility Model define responsabilidades de segurança, mas não é um framework de adoção.",
      C: "Correta. O AWS CAF orienta o planejamento da adoção da nuvem por perspectivas de negócio, pessoas, governança e tecnologia.",
      D: "Errada. O AWS Pricing Calculator estima custos, e não orienta a transição organizacional.",
    },
  },
  {
    id: 19,
    domain: 1,
    category: "Cloud Architecture",
    question:
      "Uma aplicação guarda as <mark>sessões dos usuários</mark> na memória de um único servidor, o que impede de adicionar novas instâncias para <mark>escalar horizontalmente</mark>. Qual prática de design resolve esse problema?",
    options: {
      A: "Aumentar a memória do servidor atual",
      B: "Tornar a aplicação stateless e guardar as sessões em um armazenamento externo",
      C: "Desativar o Auto Scaling",
      D: "Usar apenas uma Availability Zone",
    },
    correctAnswer: "B",
    explanation:
      "Ao tirar o estado da instância e guardá-lo em um serviço externo, como Amazon ElastiCache ou Amazon DynamoDB, qualquer instância pode atender qualquer requisição. Isso permite escalar horizontalmente.",
    optionNotes: {
      A: "Errada. Mais memória ainda prende a sessão a um único servidor, e isso não permite escalar horizontalmente.",
      B: "Correta. Com a aplicação stateless, as sessões ficam em um serviço externo e qualquer instância pode atender o usuário.",
      C: "Errada. Desativar o Auto Scaling vai na direção contrária à escalabilidade horizontal.",
      D: "Errada. Usar uma única AZ não resolve o acoplamento de sessão e ainda aumenta o risco de indisponibilidade.",
    },
  },
  {
    id: 20,
    domain: 1,
    category: "Cloud Concepts",
    question:
      "Qual componente da infraestrutura global da AWS é usado para <mark>armazenar conteúdo em cache</mark> próximo aos usuários finais, reduzindo a <mark>latência</mark>?",
    options: {
      A: "Availability Zone",
      B: "Edge location",
      C: "Local Zone",
      D: "AWS Region",
    },
    correctAnswer: "B",
    explanation:
      "Edge locations são pontos de presença distribuídos ao redor do mundo, usados pelo Amazon CloudFront para armazenar conteúdo em cache. Elas ficam mais próximas dos usuários do que uma Region.",
    optionNotes: {
      A: "Errada. Uma Availability Zone é um data center dentro de uma Region, e não um ponto de cache para usuários finais.",
      B: "Correta. Edge locations armazenam cache próximo aos usuários, reduzindo a latência de entrega.",
      C: "Errada. Local Zones são extensões de uma Region para perto de grandes centros urbanos, não são pontos de cache de CDN.",
      D: "Errada. A Region é um agrupamento de Availability Zones; ela fica mais distante do usuário que uma edge location.",
    },
  },
  {
    id: 21,
    domain: 1,
    category: "Cloud Architecture",
    question:
      "Uma empresa quer <mark>reduzir o impacto ambiental</mark> de sua carga de trabalho na nuvem, como <mark>consumo de energia</mark> e uso de recursos. Qual pilar do Well-Architected Framework trata desse objetivo?",
    options: {
      A: "Sustainability",
      B: "Reliability",
      C: "Security",
      D: "Operational Excellence",
    },
    correctAnswer: "A",
    explanation:
      "O pilar Sustainability foca em reduzir o impacto ambiental de cargas de trabalho na nuvem, incluindo eficiência no uso de recursos e energia.",
    optionNotes: {
      A: "Correta. Sustainability trata do impacto ambiental, como consumo de energia e uso eficiente de recursos.",
      B: "Errada. Reliability trata da recuperação de falhas e da disponibilidade, não do impacto ambiental.",
      C: "Errada. Security trata da proteção de dados e sistemas, e não do impacto ambiental.",
      D: "Errada. Operational Excellence foca em operar e melhorar sistemas, sem tratar de impacto ambiental.",
    },
  },
  {
    id: 22,
    domain: 1,
    category: "Cloud Architecture",
    question:
      "Uma empresa precisa recuperar sua aplicação em outra Region caso a <mark>Region principal fique indisponível</mark>, com <mark>RTO de minutos</mark>. Qual estratégia de disaster recovery atende melhor a esse requisito?",
    options: {
      A: "Backup and restore apenas",
      B: "Armazenar os backups somente on-premises",
      C: "Copiar o código para um notebook da equipe",
      D: "Warm standby ou pilot light em outra Region",
    },
    correctAnswer: "D",
    explanation:
      "Warm standby e pilot light mantêm recursos prontos ou parcialmente ativos em outra Region, o que permite recuperação em minutos. Backup and restore leva mais tempo, pois os recursos precisam ser criados depois da falha.",
    optionNotes: {
      A: "Errada. Backup and restore funciona, mas exige criar os recursos após a falha, o que leva mais tempo que minutos.",
      B: "Errada. Backups apenas on-premises não garantem recuperação rápida se o ambiente local também for afetado.",
      C: "Errada. Código em um notebook não recupera a infraestrutura, os dados nem a disponibilidade da aplicação.",
      D: "Correta. Warm standby e pilot light deixam recursos prontos em outra Region, reduzindo muito o RTO.",
    },
  },
  {
    id: 23,
    domain: 1,
    category: "Cloud Concepts",
    question:
      "Uma empresa usa o <mark>Microsoft 365</mark> diretamente pelo navegador, <mark>sem instalar nada</mark> e sem gerenciar qualquer infraestrutura. Qual modelo de serviço de nuvem ela utiliza?",
    options: {
      A: "IaaS",
      B: "SaaS",
      C: "PaaS",
      D: "On-premises",
    },
    correctAnswer: "B",
    explanation:
      "No SaaS (Software as a Service), o fornecedor entrega a aplicação pronta e o usuário apenas a utiliza. IaaS e PaaS exigem que o cliente gerencie mais camadas do ambiente.",
    optionNotes: {
      A: "Errada. No IaaS o cliente gerencia sistema operacional e aplicações; aqui nada é instalado ou gerenciado pelo usuário.",
      B: "Correta. No SaaS o fornecedor entrega o software pronto, acessado pelo navegador, sem gerenciamento de infraestrutura.",
      C: "Errada. No PaaS o cliente ainda desenvolve e implanta sua própria aplicação, o que não ocorre no uso de um software pronto.",
      D: "Errada. On-premises significa que o software roda em infraestrutura própria da empresa, o que não é o caso.",
    },
  },
  {
    id: 24,
    domain: 1,
    category: "Cloud Architecture",
    question:
      "Uma aplicação faz muitas consultas repetidas ao banco de dados e precisa de respostas em <mark>milissegundos</mark>. Qual serviço da AWS reduz essa carga com <mark>cache em memória</mark>?",
    options: {
      A: "Amazon ElastiCache",
      B: "AWS Backup",
      C: "Amazon S3 Glacier",
      D: "AWS Config",
    },
    correctAnswer: "A",
    explanation:
      "O Amazon ElastiCache oferece cache em memória gerenciado, compatível com Redis e Memcached. Ele atende leituras repetidas em milissegundos e reduz a carga sobre o banco de dados.",
    optionNotes: {
      A: "Correta. O ElastiCache mantém dados em memória, atendendo leituras repetidas em milissegundos.",
      B: "Errada. O AWS Backup gerencia cópias de segurança, e não atende consultas em tempo real.",
      C: "Errada. O S3 Glacier é armazenamento de arquivamento, com recuperação lenta, o oposto de baixa latência.",
      D: "Errada. O AWS Config registra configurações de recursos e não é uma camada de cache.",
    },
  },
  {
    id: 25,
    domain: 1,
    category: "Cloud Architecture",
    question:
      "Uma aplicação precisa reagir automaticamente quando um arquivo é enviado a um <mark>bucket do Amazon S3</mark>, <mark>sem manter servidores ligados</mark> esperando o evento. Qual serviço atende a esse cenário?",
    options: {
      A: "Amazon EC2 Auto Scaling",
      B: "AWS Lambda",
      C: "AWS Snowball",
      D: "Amazon Lightsail",
    },
    correctAnswer: "B",
    explanation:
      "O AWS Lambda executa código em resposta a eventos, como o upload de um objeto no S3, e cobra apenas pelo tempo de execução. Não há servidor ocioso esperando o evento.",
    optionNotes: {
      A: "Errada. EC2 Auto Scaling ajusta instâncias, mas elas precisam estar ligadas, o que o cenário quer evitar.",
      B: "Correta. O Lambda é serverless e é acionado por eventos do S3, sem servidores ociosos.",
      C: "Errada. O Snowball é um dispositivo físico para transferir grandes volumes de dados, sem reagir a eventos.",
      D: "Errada. O Lightsail é um servidor virtual de preço fixo, que precisa ficar ligado o tempo todo.",
    },
  },
  {
    id: 26,
    domain: 1,
    category: "Cloud Architecture",
    question:
      "Uma equipe <mark>troca uma instância pequena por outra com mais CPU e memória</mark> para atender a <mark>mais carga</mark>. Que tipo de escalabilidade foi aplicado?",
    options: {
      A: "Horizontal scaling",
      B: "Elastic scaling",
      C: "Vertical scaling",
      D: "Global scaling",
    },
    correctAnswer: "C",
    explanation:
      "Vertical scaling aumenta a capacidade de um único recurso, como trocar a instância por outra maior. Horizontal scaling adiciona mais instâncias em paralelo.",
    optionNotes: {
      A: "Errada. Horizontal scaling adiciona mais instâncias, e aqui a equipe trocou uma instância por outra maior.",
      B: "Errada. Elastic descreve a capacidade de ajustar recursos automaticamente, não o tipo de aumento aplicado aqui.",
      C: "Correta. Aumentar o tamanho de um único recurso é vertical scaling.",
      D: "Errada. Global scaling não é um tipo de escalabilidade; trata de alcance geográfico.",
    },
  },
  {
    id: 27,
    domain: 1,
    category: "Cloud Concepts",
    question:
      "Qual afirmação sobre o <mark>Amazon S3 Standard</mark> está <mark>correta</mark>?",
    options: {
      A: "É um armazenamento em bloco usado como disco de inicialização de instâncias EC2",
      B: "Foi projetado para oferecer durabilidade de 99,999999999% (11 noves) para os objetos",
      C: "Precisa ser montado como sistema de arquivos no sistema operacional",
      D: "Funciona apenas dentro de uma única Availability Zone",
    },
    correctAnswer: "B",
    explanation:
      "O Amazon S3 Standard é projetado para durabilidade de 99,999999999% e armazena objetos redundantemente em várias Availability Zones. Ele não é um armazenamento em bloco, não precisa ser montado e não se limita a uma AZ.",
    optionNotes: {
      A: "Errada. Armazenamento em bloco para instâncias é o Amazon EBS; o S3 armazena objetos.",
      B: "Correta. O S3 Standard é projetado para 11 noves de durabilidade e replica os objetos em várias AZs.",
      C: "Errada. O S3 é acessado por API ou console, e não precisa ser montado como sistema de arquivos.",
      D: "Errada. O S3 armazena dados em várias Availability Zones dentro da Region.",
    },
  },
  {
    id: 28,
    domain: 1,
    category: "Cloud Architecture",
    question:
      "Uma equipe quer fazer mudanças pequenas e frequentes com <mark>menor risco</mark>, usando <mark>infraestrutura como código</mark> e rollback fácil. Qual pilar do Well-Architected Framework orienta essa prática?",
    options: {
      A: "Cost Optimization",
      B: "Sustainability",
      C: "Performance Efficiency",
      D: "Operational Excellence",
    },
    correctAnswer: "D",
    explanation:
      "Operational Excellence orienta a operar e melhorar sistemas por meio de automação, pequenas mudanças reversíveis e infraestrutura como código.",
    optionNotes: {
      A: "Errada. Cost Optimization trata de reduzir gastos, e não de como fazer mudanças com segurança.",
      B: "Errada. Sustainability trata do impacto ambiental da carga de trabalho.",
      C: "Errada. Performance Efficiency foca em usar recursos de forma eficiente, não no processo de mudança.",
      D: "Correta. Operational Excellence incentiva automação, mudanças pequenas e reversíveis e infraestrutura como código.",
    },
  },
  {
    id: 29,
    domain: 1,
    category: "Cloud Concepts",
    question:
      "Qual é o <mark>principal benefício</mark> de a AWS oferecer <mark>múltiplas Regions</mark> ao redor do mundo?",
    options: {
      A: "Reduzir o custo de licenças de software",
      B: "Atender exigências de residência de dados e reduzir a latência para usuários em outras regiões",
      C: "Eliminar a necessidade de backups",
      D: "Remover a necessidade de IAM",
    },
    correctAnswer: "B",
    explanation:
      "Múltiplas Regions permitem manter os dados no país exigido pela regulamentação e colocar a aplicação mais perto dos usuários, reduzindo a latência. Backups e controle de acesso continuam necessários.",
    optionNotes: {
      A: "Errada. Múltiplas Regions não tratam de licenciamento de software.",
      B: "Correta. Escolher Regions permite cumprir residência de dados e aproximar a aplicação dos usuários.",
      C: "Errada. Mesmo com várias Regions, backups continuam essenciais para recuperação de dados.",
      D: "Errada. O IAM controla acesso em todas as Regions e continua necessário.",
    },
  },
  {
    id: 30,
    domain: 1,
    category: "Cloud Architecture",
    question:
      "Uma equipe quer executar <mark>contêineres</mark> sem gerenciar <mark>clusters ou instâncias EC2</mark> subjacentes. Qual opção de computação atende a esse requisito?",
    options: {
      A: "Amazon ECS com instâncias EC2 gerenciadas pela própria equipe",
      B: "Amazon Lightsail",
      C: "AWS Snowcone",
      D: "AWS Fargate",
    },
    correctAnswer: "D",
    explanation:
      "O AWS Fargate é um mecanismo serverless para contêineres, usado com Amazon ECS ou Amazon EKS. A equipe define a aplicação e a AWS cuida dos servidores por trás dela.",
    optionNotes: {
      A: "Errada. Com ECS sobre EC2, a equipe continua gerenciando as instâncias, o que o cenário quer evitar.",
      B: "Errada. O Lightsail é um servidor virtual de preço fixo, não um serviço de execução de contêineres sem servidores.",
      C: "Errada. O Snowcone é um dispositivo físico portátil para coleta e transferência de dados na borda.",
      D: "Correta. O Fargate executa contêineres sem que a equipe gerencie servidores ou instâncias.",
    },
  },
  {
    id: 31,
    domain: 1,
    category: "Cloud Concepts",
    question:
      "Uma startup quer disponibilizar sua aplicação para usuários na Europa e na Ásia em <mark>poucos minutos</mark>, <mark>sem construir nenhum data center</mark>. Qual vantagem da computação em nuvem descreve esse benefício?",
    options: {
      A: "Trade fixed expense for variable expense",
      B: "Go global in minutes",
      C: "Stop guessing capacity",
      D: "Increase speed and agility",
    },
    correctAnswer: "B",
    explanation:
      "Go global in minutes: com a infraestrutura global da AWS, a aplicação pode ser implantada em várias Regions rapidamente, sem construir data centers próprios.",
    optionNotes: {
      A: "Errada. Trade fixed expense for variable expense trata do modelo de pagamento, e não da velocidade de alcance mundial.",
      B: "Correta. A infraestrutura global permite implantar a aplicação em várias Regions em poucos minutos.",
      C: "Errada. Stop guessing capacity trata de dimensionar a capacidade, e não de alcance geográfico.",
      D: "Errada. Increase speed and agility é um benefício real, mas aqui o foco é o alcance global imediato.",
    },
  },

  // ═════════ Domínio 2: Segurança e Conformidade ═════════

  {
    id: 3,
    domain: 2,
    category: "Security & Compliance",
    question:
      "Um administrador precisa adicionar uma camada de firewall que atue no <mark>nível da sub-rede</mark>, seja <mark>stateless</mark> e permita criar regras explícitas de <mark>negação (deny)</mark> para bloquear um intervalo de endereços IP. Qual recurso deve ser usado?",
    options: {
      A: "Security Group",
      B: "Network ACL",
      C: "AWS WAF",
      D: "Internet Gateway",
    },
    correctAnswer: "B",
    explanation:
      "A Network ACL funciona no nível da sub-rede, é stateless (o tráfego de retorno precisa de regra própria) e aceita regras allow e deny avaliadas por número. Por isso é a opção que atende a todos os requisitos do enunciado.",
    optionNotes: {
      A: "Errada. O Security Group atua no nível da instância (ENI), é stateful e aceita apenas regras de allow.",
      B: "Correta. A Network ACL atua na sub-rede, é stateless e aceita regras allow e deny numeradas.",
      C: "Errada. O AWS WAF filtra requisições web na camada 7 (HTTP/HTTPS) e não atua na sub-rede.",
      D: "Errada. O Internet Gateway apenas conecta a VPC à internet; não possui regras de filtragem de tráfego.",
    },
  },
  {
    id: 4,
    domain: 2,
    category: "Security & Compliance",
    question:
      "Uma empresa executa suas aplicações em instâncias Amazon EC2. De acordo com o <mark>Shared Responsibility Model</mark>, qual das tarefas abaixo é de responsabilidade do <mark>cliente</mark>?",
    options: {
      A: "Garantir a segurança física dos data centers",
      B: "Manter a camada de virtualização (hypervisor)",
      C: "Substituir o hardware de rede defeituoso",
      D: "Aplicar patches de segurança no sistema operacional convidado (guest OS)",
    },
    correctAnswer: "D",
    explanation:
      "A AWS é responsável pela segurança DA nuvem (instalações físicas, hardware, rede global e hypervisor). O cliente é responsável pela segurança NA nuvem. No Amazon EC2, que é IaaS, isso inclui atualizar o guest OS, configurar Security Groups, gerenciar AWS IAM e proteger os dados.",
    optionNotes: {
      A: "Errada. A segurança física dos data centers é responsabilidade da AWS (segurança DA nuvem).",
      B: "Errada. O hypervisor e a camada de virtualização são gerenciados pela AWS.",
      C: "Errada. Substituir hardware defeituoso é tarefa da AWS, que mantém toda a infraestrutura física.",
      D: "Correta. No EC2 (IaaS), o cliente cuida do guest OS: patches, configuração e a segurança das próprias aplicações.",
    },
  },
  {
    id: 32,
    domain: 2,
    category: "Security & Compliance",
    question:
      "Um desenvolvedor precisa apenas <mark>ler objetos</mark> de um bucket específico do Amazon S3. Qual prática segue o <mark>princípio do menor privilégio</mark>?",
    options: {
      A: "Criar uma política IAM que permita s3:GetObject somente nesse bucket",
      B: "Anexar a política AdministratorAccess ao usuário",
      C: "Compartilhar as credenciais do usuário root com a equipe",
      D: "Usar as access keys do usuário root para as tarefas diárias",
    },
    correctAnswer: "A",
    explanation:
      "O menor privilégio concede somente as permissões necessárias. Uma política IAM com s3:GetObject restrita ao bucket cumpre isso. AdministratorAccess e o usuário root dão acesso amplo demais.",
    optionNotes: {
      A: "Correta. A política limita a ação de leitura (s3:GetObject) a um único bucket, o que é o menor privilégio.",
      B: "Errada. AdministratorAccess concede acesso total à conta, muito além da leitura de um bucket.",
      C: "Errada. Compartilhar credenciais do root é uma má prática e impede rastrear quem fez cada ação.",
      D: "Errada. O usuário root tem acesso irrestrito; ele deve ser evitado em tarefas do dia a dia.",
    },
  },
  {
    id: 33,
    domain: 2,
    category: "Security & Compliance",
    question:
      "Qual prática deve ser <mark>evitada</mark> para proteger a conta <mark>root</mark> da AWS?",
    options: {
      A: "Habilitar MFA na conta root",
      B: "Revisar periodicamente quem tem acesso à conta root",
      C: "Criar access keys para a conta root e usá-las no dia a dia",
      D: "Usar usuários IAM para as tarefas do dia a dia",
    },
    correctAnswer: "C",
    explanation:
      "A conta root tem acesso total e não deve ser usada no dia a dia. Access keys dela, quando existem, ampliam o risco de vazamento. A recomendação é usar MFA, revisar o acesso e operar com usuários IAM ou IAM Identity Center.",
    optionNotes: {
      A: "Errada. Habilitar MFA é uma prática recomendada para proteger a conta root.",
      B: "Errada. Revisar o acesso à conta root periodicamente é uma boa prática de governança.",
      C: "Correta. Access keys da conta root devem ser evitadas, pois dão acesso total e são alvo de vazamentos.",
      D: "Errada. Usar identidades IAM no dia a dia limita o uso da conta root, como recomenda a AWS.",
    },
  },
  {
    id: 34,
    domain: 2,
    category: "Security & Compliance",
    question:
      "Uma empresa precisa criptografar dados em repouso no Amazon EBS e gerenciar as chaves de criptografia com <mark>rotação</mark> e <mark>auditoria</mark> pela AWS. Qual serviço atende a esse requisito?",
    options: {
      A: "AWS Certificate Manager",
      B: "Amazon Cognito",
      C: "AWS Shield",
      D: "AWS Key Management Service (AWS KMS)",
    },
    correctAnswer: "D",
    explanation:
      "O AWS KMS cria e controla chaves de criptografia, com rotação e registro de uso no CloudTrail. Ele é integrado ao Amazon EBS, S3 e RDS. ACM gerencia certificados TLS, e não chaves de dados.",
    optionNotes: {
      A: "Errada. O AWS Certificate Manager gerencia certificados TLS, e não as chaves de criptografia de dados em repouso.",
      B: "Errada. O Amazon Cognito cuida de autenticação de usuários de aplicações, sem gerenciar chaves de volumes.",
      C: "Errada. O AWS Shield protege contra ataques DDoS, e não criptografa dados.",
      D: "Correta. O AWS KMS gerencia chaves de criptografia, com rotação e auditoria, e se integra ao Amazon EBS.",
    },
  },
  {
    id: 35,
    domain: 2,
    category: "Security & Compliance",
    question:
      "Qual serviço protege aplicações contra ataques <mark>DDoS</mark> na camada de rede e transporte, com proteção <mark>sem custo adicional</mark> para todos os clientes?",
    options: {
      A: "AWS WAF",
      B: "Amazon Inspector",
      C: "AWS Config",
      D: "AWS Shield Standard",
    },
    correctAnswer: "D",
    explanation:
      "O AWS Shield Standard é ativado automaticamente para todas as contas e protege contra ataques DDoS comuns nas camadas 3 e 4 sem custo adicional. O AWS Shield Advanced é pago e oferece proteção ampliada.",
    optionNotes: {
      A: "Errada. O AWS WAF filtra requisições HTTP por regras e é cobrado por regra e requisição, não é a proteção DDoS gratuita.",
      B: "Errada. O Amazon Inspector procura vulnerabilidades de software, e não bloqueia ataques DDoS.",
      C: "Errada. O AWS Config registra e avalia configurações de recursos, sem proteção contra DDoS.",
      D: "Correta. O Shield Standard é automático, sem custo adicional, e protege contra DDoS nas camadas 3 e 4.",
    },
  },
  {
    id: 36,
    domain: 2,
    category: "Security & Compliance",
    question:
      "Qual serviço verifica <mark>automaticamente</mark> instâncias EC2 e imagens de contêiner em busca de <mark>vulnerabilidades de software</mark>?",
    options: {
      A: "Amazon GuardDuty",
      B: "AWS Artifact",
      C: "AWS CloudTrail",
      D: "Amazon Inspector",
    },
    correctAnswer: "D",
    explanation:
      "O Amazon Inspector faz varreduras contínuas de vulnerabilidades em instâncias EC2, imagens de contêiner no Amazon ECR e funções Lambda, e gera achados priorizados.",
    optionNotes: {
      A: "Errada. O Amazon GuardDuty detecta atividade maliciosa e comportamento anômalo, não vulnerabilidades de software.",
      B: "Errada. O AWS Artifact fornece relatórios de conformidade da AWS, e não verifica a sua infraestrutura.",
      C: "Errada. O AWS CloudTrail registra chamadas de API, mas não procura vulnerabilidades.",
      D: "Correta. O Inspector faz varreduras contínuas de vulnerabilidades em EC2, ECR e Lambda.",
    },
  },
  {
    id: 37,
    domain: 2,
    category: "Security & Compliance",
    question:
      "Qual serviço analisa <mark>logs do AWS CloudTrail</mark>, <mark>VPC Flow Logs</mark> e logs de DNS para detectar atividade maliciosa ou comportamento anômalo?",
    options: {
      A: "Amazon GuardDuty",
      B: "AWS Shield",
      C: "AWS Trusted Advisor",
      D: "AWS Secrets Manager",
    },
    correctAnswer: "A",
    explanation:
      "O Amazon GuardDuty é um serviço de detecção de ameaças que usa machine learning e inteligência de ameaças sobre fontes como CloudTrail, VPC Flow Logs e DNS.",
    optionNotes: {
      A: "Correta. O GuardDuty analisa essas fontes de log e aponta ameaças e comportamentos anômalos.",
      B: "Errada. O AWS Shield protege contra DDoS, e não analisa logs para detectar atividade maliciosa.",
      C: "Errada. O Trusted Advisor dá recomendações de boas práticas, mas não detecta ameaças em tempo real.",
      D: "Errada. O AWS Secrets Manager guarda e rotaciona segredos, e não analisa logs.",
    },
  },
  {
    id: 38,
    domain: 2,
    category: "Security & Compliance",
    question:
      "Uma empresa precisa baixar <mark>relatórios de conformidade</mark> da AWS, como SOC 2 e certificações ISO, para apresentar em uma <mark>auditoria</mark>. Qual serviço fornece esses documentos?",
    options: {
      A: "AWS Config",
      B: "Amazon Macie",
      C: "AWS Organizations",
      D: "AWS Artifact",
    },
    correctAnswer: "D",
    explanation:
      "O AWS Artifact é o portal central de relatórios de conformidade e acordos da AWS, como SOC e ISO. Ele não verifica a conformidade da sua própria conta, papel do AWS Config.",
    optionNotes: {
      A: "Errada. O AWS Config avalia a conformidade dos seus recursos, mas não fornece os relatórios da AWS.",
      B: "Errada. O Amazon Macie descobre dados sensíveis em buckets S3, e não entrega relatórios de conformidade.",
      C: "Errada. O AWS Organizations gerencia várias contas, sem fornecer relatórios de conformidade.",
      D: "Correta. O AWS Artifact disponibiliza relatórios de conformidade e acordos, como SOC 2 e ISO, para download.",
    },
  },
  {
    id: 39,
    domain: 2,
    category: "Security & Compliance",
    question:
      "Qual serviço usa <mark>machine learning</mark> para descobrir e proteger <mark>dados sensíveis</mark>, como informações pessoais, armazenados no Amazon S3?",
    options: {
      A: "AWS Shield",
      B: "Amazon Macie",
      C: "Amazon Cognito",
      D: "AWS Trusted Advisor",
    },
    correctAnswer: "B",
    explanation:
      "O Amazon Macie usa machine learning e reconhecimento de padrões para descobrir dados sensíveis, como PII, em buckets do Amazon S3, e gera alertas sobre exposição.",
    optionNotes: {
      A: "Errada. O AWS Shield protege contra ataques DDoS, e não analisa o conteúdo dos dados.",
      B: "Correta. O Macie identifica dados sensíveis, como informações pessoais, nos buckets S3 usando machine learning.",
      C: "Errada. O Amazon Cognito gerencia autenticação de usuários, e não procura dados sensíveis em buckets.",
      D: "Errada. O Trusted Advisor dá recomendações gerais de boas práticas, sem analisar o conteúdo de buckets.",
    },
  },
  {
    id: 40,
    domain: 2,
    category: "Security & Compliance",
    question:
      "Uma aplicação móvel precisa <mark>autenticar usuários finais</mark> com login social e gerenciar <mark>pools de usuários</mark>. Qual serviço deve ser usado?",
    options: {
      A: "AWS Identity and Access Management (IAM)",
      B: "AWS Organizations",
      C: "Amazon Cognito",
      D: "Amazon Macie",
    },
    correctAnswer: "C",
    explanation:
      "O Amazon Cognito gerencia autenticação e autorização de usuários finais de aplicações, com user pools e login social. O IAM é voltado para identidades que operam dentro da conta AWS, como funcionários e serviços.",
    optionNotes: {
      A: "Errada. O IAM controla acesso a recursos AWS para identidades da conta, e não gerencia os usuários finais de um app móvel.",
      B: "Errada. O AWS Organizations agrupa e governa várias contas AWS, sem autenticar usuários de aplicações.",
      C: "Correta. O Cognito gerencia user pools e login social para usuários finais de aplicações.",
      D: "Errada. O Amazon Macie descobre dados sensíveis no S3, e não faz autenticação de usuários.",
    },
  },
  {
    id: 41,
    domain: 2,
    category: "Security & Compliance",
    question:
      "Em uma instância <mark>Amazon RDS</mark>, qual responsabilidade é do <mark>cliente</mark> de acordo com o Shared Responsibility Model?",
    options: {
      A: "Aplicar patches no sistema operacional do host de banco de dados",
      B: "Garantir a segurança física dos data centers",
      C: "Gerenciar permissões de usuários do banco e a configuração de criptografia",
      D: "Substituir discos com falha no hardware",
    },
    correctAnswer: "C",
    explanation:
      "No RDS, a AWS cuida do host, do sistema operacional e do hardware. O cliente é responsável pelos dados, pelas permissões de usuários do banco, pela configuração de rede e pela criptografia.",
    optionNotes: {
      A: "Errada. No RDS, o sistema operacional do host é gerenciado pela AWS.",
      B: "Errada. A segurança física dos data centers é responsabilidade da AWS.",
      C: "Correta. Permissões de usuários do banco e configuração de criptografia são responsabilidades do cliente no RDS.",
      D: "Errada. Substituir discos com falha é tarefa da AWS, que mantém a infraestrutura.",
    },
  },
  {
    id: 42,
    domain: 2,
    category: "Security & Compliance",
    question:
      "Uma aplicação em uma instância EC2 precisa acessar o <mark>Amazon S3</mark> <mark>sem armazenar access keys</mark> no código. Qual é a melhor prática?",
    options: {
      A: "Anexar uma IAM role à instância EC2",
      B: "Colocar as access keys diretamente no código-fonte",
      C: "Passar as credenciais do usuário root por variáveis de ambiente",
      D: "Versionar um arquivo .env em um repositório público",
    },
    correctAnswer: "A",
    explanation:
      "Uma IAM role associada à instância fornece credenciais temporárias, renovadas automaticamente. Isso dispensa armazenar chaves de longo prazo no código ou em arquivos.",
    optionNotes: {
      A: "Correta. A IAM role fornece credenciais temporárias e rotacionadas automaticamente, sem chaves no código.",
      B: "Errada. Chaves no código-fonte podem vazar e são uma má prática de segurança.",
      C: "Errada. Usar o root é inseguro, e variáveis de ambiente ainda expõem credenciais de longo prazo.",
      D: "Errada. Publicar um .env em repositório público expõe credenciais a qualquer pessoa.",
    },
  },
  {
    id: 43,
    domain: 2,
    category: "Security & Compliance",
    question:
      "Qual serviço <mark>agrega alertas de segurança</mark> de vários serviços AWS e verifica a conformidade com padrões como <mark>CIS AWS Foundations</mark>?",
    options: {
      A: "AWS Budgets",
      B: "AWS Snow Family",
      C: "Amazon Route 53",
      D: "AWS Security Hub",
    },
    correctAnswer: "D",
    explanation:
      "O AWS Security Hub centraliza achados de segurança do GuardDuty, Inspector, Macie e outros serviços, e avalia a conta contra padrões como CIS AWS Foundations Benchmark.",
    optionNotes: {
      A: "Errada. O AWS Budgets controla gastos e envia alertas de orçamento, sem tratar de segurança.",
      B: "Errada. A Snow Family é de dispositivos para transferência de dados, sem relação com verificação de segurança.",
      C: "Errada. O Amazon Route 53 é um serviço de DNS, e não agrega alertas de segurança.",
      D: "Correta. O Security Hub reúne achados de segurança de vários serviços e verifica padrões como o CIS.",
    },
  },
  {
    id: 44,
    domain: 2,
    category: "Security & Compliance",
    question:
      "Uma aplicação web sofre ataques de <mark>SQL injection</mark> e <mark>cross-site scripting</mark>. Qual serviço filtra essas requisições HTTP com regras?",
    options: {
      A: "AWS Shield Standard",
      B: "AWS WAF",
      C: "Network ACL",
      D: "Amazon Inspector",
    },
    correctAnswer: "B",
    explanation:
      "O AWS WAF (Web Application Firewall) inspeciona requisições HTTP e HTTPS na camada 7 e bloqueia padrões como SQL injection e XSS, usando regras gerenciadas ou próprias.",
    optionNotes: {
      A: "Errada. O Shield Standard protege contra DDoS nas camadas 3 e 4, e não inspeciona o conteúdo das requisições.",
      B: "Correta. O AWS WAF inspeciona requisições web e bloqueia SQL injection e XSS com regras.",
      C: "Errada. A Network ACL filtra tráfego por IP e porta na sub-rede, sem analisar o conteúdo HTTP.",
      D: "Errada. O Inspector procura vulnerabilidades em recursos, e não bloqueia requisições em tempo real.",
    },
  },
  {
    id: 45,
    domain: 2,
    category: "Security & Compliance",
    question:
      "Um <mark>Security Group</mark> permite tráfego de entrada na <mark>porta 443</mark>. O tráfego de resposta precisa de uma regra de saída separada?",
    options: {
      A: "Não, o Security Group é stateful e a resposta é permitida automaticamente",
      B: "Sim, sempre é preciso criar uma regra de saída separada",
      C: "Sim, mas somente para Network ACLs",
      D: "Sim, mas somente quando se usa IPv6",
    },
    correctAnswer: "A",
    explanation:
      "Security Groups são stateful: se uma conexão de entrada é permitida, o tráfego de resposta também é liberado automaticamente. Já as Network ACLs são stateless e exigem regras para os dois sentidos.",
    optionNotes: {
      A: "Correta. Security Groups são stateful, então o tráfego de resposta de uma conexão permitida é liberado.",
      B: "Errada. Essa exigência vale para Network ACLs, que são stateless, e não para Security Groups.",
      C: "Errada. Network ACLs são stateless, mas a pergunta trata de Security Group, que é stateful.",
      D: "Errada. O estado da conexão não depende do uso de IPv6.",
    },
  },
  {
    id: 46,
    domain: 2,
    category: "Security & Compliance",
    question:
      "Qual recurso fornece <mark>certificados TLS gerenciados</mark> e gratuitos para proteger <mark>conexões HTTPS</mark> em serviços como Elastic Load Balancing e Amazon CloudFront?",
    options: {
      A: "AWS Certificate Manager (ACM)",
      B: "AWS KMS",
      C: "AWS Secrets Manager",
      D: "AWS Directory Service",
    },
    correctAnswer: "A",
    explanation:
      "O AWS Certificate Manager provisiona, renova automaticamente e integra certificados TLS públicos a serviços como ELB e CloudFront, sem custo para certificados públicos.",
    optionNotes: {
      A: "Correta. O ACM provisiona e renova certificados TLS gratuitos, integrados ao ELB e ao CloudFront.",
      B: "Errada. O AWS KMS gerencia chaves de criptografia, e não emite certificados TLS.",
      C: "Errada. O Secrets Manager guarda e rotaciona segredos, mas não emite certificados TLS.",
      D: "Errada. O AWS Directory Service fornece diretórios gerenciados, sem relação com certificados TLS.",
    },
  },
  {
    id: 47,
    domain: 2,
    category: "Security & Compliance",
    question:
      "Uma aplicação precisa obter senhas de banco de dados que devem ser <mark>rotacionadas automaticamente</mark> e <mark>buscadas de forma segura em tempo de execução</mark>. Qual serviço atende a esse requisito?",
    options: {
      A: "Amazon S3 com versionamento",
      B: "AWS CloudTrail",
      C: "AWS Secrets Manager",
      D: "Amazon Inspector",
    },
    correctAnswer: "C",
    explanation:
      "O AWS Secrets Manager armazena segredos criptografados com KMS e oferece rotação automática para bancos suportados, como RDS. A aplicação os busca por API, sem gravá-los no código.",
    optionNotes: {
      A: "Errada. O S3 com versionamento guarda objetos e versões, sem rotacionar senhas automaticamente.",
      B: "Errada. O CloudTrail registra chamadas de API, mas não armazena nem rotaciona segredos.",
      C: "Correta. O Secrets Manager armazena segredos criptografados, com rotação automática para bancos suportados.",
      D: "Errada. O Inspector procura vulnerabilidades, e não gerencia senhas.",
    },
  },
  {
    id: 48,
    domain: 2,
    category: "Security & Compliance",
    question:
      "Uma empresa precisa comprovar em <mark>auditoria</mark> o <mark>histórico de chamadas de API</mark> feitas em sua conta AWS. Qual serviço registra essas ações?",
    options: {
      A: "Amazon CloudWatch Dashboards",
      B: "AWS Budgets",
      C: "Amazon Route 53 Resolver",
      D: "AWS CloudTrail",
    },
    correctAnswer: "D",
    explanation:
      "O AWS CloudTrail registra as chamadas de API e as ações feitas na conta, incluindo quem fez a ação, quando e de qual origem. Esses registros são a base de auditoria.",
    optionNotes: {
      A: "Errada. O CloudWatch Dashboards exibe métricas em painéis, e não registra o histórico de chamadas de API.",
      B: "Errada. O AWS Budgets controla gastos, sem registrar ações na conta.",
      C: "Errada. O Route 53 Resolver resolve consultas DNS dentro da VPC, sem registrar chamadas de API.",
      D: "Correta. O CloudTrail registra quem fez cada chamada de API, quando e de onde, base para auditoria.",
    },
  },
  {
    id: 49,
    domain: 2,
    category: "Security & Compliance",
    question:
      "Uma empresa com <mark>centenas de contas AWS</mark> quer dar aos funcionários <mark>acesso único (SSO)</mark> com o login corporativo. Qual serviço atende a esse requisito?",
    options: {
      A: "Access keys do IAM criadas para cada funcionário",
      B: "Pools de usuários do Amazon Cognito para cada funcionário",
      C: "AWS IAM Identity Center",
      D: "Uma conta root compartilhada pela equipe",
    },
    correctAnswer: "C",
    explanation:
      "O AWS IAM Identity Center centraliza o acesso de funcionários a várias contas AWS com login único, integrado a provedores de identidade corporativos. Ele evita chaves de longo prazo e contas root compartilhadas.",
    optionNotes: {
      A: "Errada. Access keys por funcionário são de longo prazo, difíceis de gerenciar e não oferecem SSO.",
      B: "Errada. O Cognito é voltado a usuários finais de aplicações, e não ao acesso de funcionários às contas AWS.",
      C: "Correta. O IAM Identity Center dá SSO aos funcionários em várias contas AWS, com login corporativo.",
      D: "Errada. Conta root compartilhada é uma má prática: não há rastreabilidade nem controle individual de acesso.",
    },
  },
  {
    id: 50,
    domain: 2,
    category: "Security & Compliance",
    question:
      "Qual item do IAM concede <mark>permissões temporárias</mark> a serviços ou usuários federados, <mark>sem credenciais de longo prazo</mark>?",
    options: {
      A: "IAM role",
      B: "IAM user com senha",
      C: "IAM group",
      D: "Usuário root",
    },
    correctAnswer: "A",
    explanation:
      "Uma IAM role é assumida por um serviço, usuário ou identidade federada e gera credenciais temporárias. Não há senha ou access key fixa associada à role.",
    optionNotes: {
      A: "Correta. A IAM role gera credenciais temporárias, assumidas por serviços ou identidades federadas.",
      B: "Errada. Um IAM user tem credenciais de longo prazo, o que o cenário quer evitar.",
      C: "Errada. Um IAM group agrupa usuários para atribuir permissões, mas não emite credenciais temporárias.",
      D: "Errada. O usuário root tem credenciais de longo prazo e acesso total; não é uma solução de acesso temporário.",
    },
  },
  {
    id: 51,
    domain: 2,
    category: "Security & Compliance",
    question:
      "Uma empresa quer impedir que <mark>qualquer conta-membro</mark> desative o <mark>AWS CloudTrail</mark>, mesmo que um administrador local tenha permissões. Qual recurso aplica essa restrição?",
    options: {
      A: "Service control policy (SCP) no AWS Organizations",
      B: "Security Group",
      C: "Tags de usuário do IAM",
      D: "Alertas do AWS Budgets",
    },
    correctAnswer: "A",
    explanation:
      "Service control policies do AWS Organizations definem o máximo de permissões das contas-membro. Mesmo um administrador local não consegue ultrapassar a SCP, o que permite bloquear ações como desativar o CloudTrail.",
    optionNotes: {
      A: "Correta. A SCP limita as permissões de todas as contas-membro, inclusive administradores locais.",
      B: "Errada. Security Groups controlam tráfego de rede, e não ações de API como desativar o CloudTrail.",
      C: "Errada. Tags servem para organização e rastreamento, sem limitar ações de API.",
      D: "Errada. O AWS Budgets envia alertas de gasto, e não impede ações na conta.",
    },
  },
  {
    id: 52,
    domain: 2,
    category: "Security & Compliance",
    question:
      "Um bucket do Amazon S3 deve <mark>criptografar objetos automaticamente</mark> no <mark>lado do servidor</mark>. Qual recurso atende a esse requisito?",
    options: {
      A: "Uma conexão VPN",
      B: "Criptografia padrão do bucket (SSE-S3 ou SSE-KMS)",
      C: "S3 Transfer Acceleration",
      D: "AWS Snowball",
    },
    correctAnswer: "B",
    explanation:
      "A criptografia padrão do bucket aplica SSE-S3 ou SSE-KMS a todo objeto gravado, sem que o cliente precise fazer nada a cada upload. As demais opções tratam de rede ou transferência, não de criptografia em repouso.",
    optionNotes: {
      A: "Errada. A VPN protege dados em trânsito, e não criptografa os objetos armazenados no bucket.",
      B: "Correta. A criptografia padrão cifra automaticamente todos os objetos gravados no bucket, no lado do servidor.",
      C: "Errada. O Transfer Acceleration acelera uploads pela rede da AWS, sem criptografar objetos em repouso.",
      D: "Errada. O Snowball é um dispositivo físico de transferência, sem relação com criptografia do bucket.",
    },
  },
  {
    id: 53,
    domain: 2,
    category: "Security & Compliance",
    question:
      "De acordo com o <mark>Shared Responsibility Model</mark>, qual é a <mark>responsabilidade da AWS</mark> em um ambiente de nuvem?",
    options: {
      A: "Proteger a infraestrutura global que executa todos os serviços AWS",
      B: "Configurar as políticas do IAM da conta do cliente",
      C: "Aplicar patches no sistema operacional de instâncias EC2",
      D: "Classificar os dados sensíveis do cliente",
    },
    correctAnswer: "A",
    explanation:
      "A AWS é responsável pela segurança DA nuvem: data centers, hardware, rede global e a infraestrutura que executa os serviços. As configurações, dados e sistemas operacionais dos clientes são responsabilidade do cliente.",
    optionNotes: {
      A: "Correta. A AWS protege a infraestrutura global, como data centers, hardware e rede, responsabilidade pela segurança DA nuvem.",
      B: "Errada. Configurar políticas IAM é responsabilidade do cliente, que define quem acessa o quê.",
      C: "Errada. Patches no sistema operacional de instâncias EC2 são responsabilidade do cliente.",
      D: "Errada. Classificar os dados é responsabilidade do cliente, que sabe o que a organização armazena.",
    },
  },
  {
    id: 54,
    domain: 2,
    category: "Security & Compliance",
    question:
      "Uma empresa precisa verificar se seus recursos continuam <mark>em conformidade</mark> com regras definidas, como buckets S3 não públicos, e manter o <mark>histórico de configurações</mark>. Qual serviço faz isso?",
    options: {
      A: "AWS Config",
      B: "AWS Pricing Calculator",
      C: "Amazon Lightsail",
      D: "AWS Snowcone",
    },
    correctAnswer: "A",
    explanation:
      "O AWS Config registra o histórico de configurações dos recursos e avalia continuamente regras de conformidade, como bloquear buckets públicos, sinalizando desvios.",
    optionNotes: {
      A: "Correta. O AWS Config registra configurações ao longo do tempo e avalia regras de conformidade continuamente.",
      B: "Errada. O Pricing Calculator estima custos antes da implantação, sem avaliar conformidade.",
      C: "Errada. O Lightsail é um servidor virtual de preço fixo, sem avaliação de conformidade.",
      D: "Errada. O Snowcone é um dispositivo portátil de transferência de dados, sem relação com regras de conformidade.",
    },
  },

  // ═════════ Domínio 3: Tecnologia e Serviços de Nuvem ═════════

  {
    id: 5,
    domain: 3,
    category: "Storage",
    question:
      "Uma aplicação em Amazon EC2 precisa de armazenamento em bloco de <mark>altíssimo desempenho</mark> para dados <mark>temporários</mark>, como cache e buffers. A equipe aceita que esses dados sejam <mark>perdidos quando a instância for parada ou encerrada</mark>. Qual opção é a mais adequada?",
    options: {
      A: "Amazon EBS",
      B: "Amazon S3 Glacier",
      C: "Instance Store",
      D: "Amazon EFS",
    },
    correctAnswer: "C",
    explanation:
      "O Instance Store é um armazenamento em bloco efêmero, fisicamente ligado ao host, com latência muito baixa e sem custo adicional. Os dados se perdem quando a instância é parada, hibernada ou encerrada.",
    optionNotes: {
      A: "Errada. O Amazon EBS é persistente: os dados sobrevivem à parada da instância, o que não é necessário aqui.",
      B: "Errada. O Amazon S3 Glacier é armazenamento de arquivamento, com recuperação lenta; não serve como disco da instância.",
      C: "Correta. O Instance Store é efêmero, com latência muito baixa, e os dados se perdem ao parar ou encerrar a instância.",
      D: "Errada. O Amazon EFS é um sistema de arquivos compartilhado e persistente, não um armazenamento efêmero.",
    },
  },
  {
    id: 6,
    domain: 3,
    category: "Networking",
    question:
      "Uma plataforma de streaming precisa entregar vídeos para usuários <mark>no mundo todo</mark> com <mark>baixa latência</mark>, mantendo o conteúdo em <mark>cache próximo aos usuários</mark>. Qual serviço da AWS deve ser utilizado?",
    options: {
      A: "AWS Direct Connect",
      B: "Elastic Load Balancing",
      C: "Amazon CloudFront",
      D: "Amazon VPC",
    },
    correctAnswer: "C",
    explanation:
      "O Amazon CloudFront é a CDN (Content Delivery Network) da AWS. Ele guarda o conteúdo em cache nas edge locations espalhadas pelo mundo, reduzindo a latência para o usuário final.",
    optionNotes: {
      A: "Errada. O Direct Connect liga a rede corporativa à AWS por um link privado; não entrega conteúdo a usuários finais.",
      B: "Errada. O Elastic Load Balancing distribui tráfego entre alvos dentro de uma Region, sem cache global.",
      C: "Correta. O CloudFront guarda o conteúdo em cache nas edge locations mais próximas de cada usuário.",
      D: "Errada. A Amazon VPC é a rede virtual isolada da conta; ela não faz entrega de conteúdo.",
    },
  },
  {
    id: 55,
    domain: 3,
    category: "Compute",
    question:
      "Uma equipe quer executar código em resposta a eventos, com tempo máximo de execução de <mark>15 minutos</mark>, <mark>sem gerenciar servidores</mark>. Qual serviço atende a esse requisito?",
    options: {
      A: "AWS Lambda",
      B: "Amazon EC2 Spot Instances",
      C: "Amazon Lightsail",
      D: "AWS Outposts",
    },
    correctAnswer: "A",
    explanation:
      "O AWS Lambda é serverless e executa funções acionadas por eventos. O tempo máximo por invocação é de 15 minutos, e a AWS gerencia toda a infraestrutura de execução.",
    optionNotes: {
      A: "Correta. O Lambda executa funções por evento, sem servidores para gerenciar, com limite de 15 minutos por execução.",
      B: "Errada. Spot Instances são servidores EC2 que a equipe ainda precisa administrar.",
      C: "Errada. O Lightsail é um servidor virtual de preço fixo, que precisa ficar ligado e gerenciado.",
      D: "Errada. O AWS Outposts leva infraestrutura AWS para o data center do cliente, que continua gerenciando servidores.",
    },
  },
  {
    id: 56,
    domain: 3,
    category: "Compute",
    question:
      "Uma aplicação tem <mark>picos de demanda</mark> à noite. Qual serviço <mark>ajusta automaticamente</mark> a quantidade de instâncias EC2 de acordo com métricas?",
    options: {
      A: "Amazon EC2 Auto Scaling",
      B: "AWS Backup",
      C: "Amazon Route 53",
      D: "AWS Snowball",
    },
    correctAnswer: "A",
    explanation:
      "O EC2 Auto Scaling adiciona e remove instâncias conforme políticas baseadas em métricas, como uso de CPU, mantendo a capacidade adequada à demanda.",
    optionNotes: {
      A: "Correta. O EC2 Auto Scaling ajusta o número de instâncias de acordo com métricas e políticas definidas.",
      B: "Errada. O AWS Backup gerencia cópias de segurança, e não ajusta a capacidade de computação.",
      C: "Errada. O Route 53 é um serviço de DNS, e não altera o número de instâncias.",
      D: "Errada. O Snowball é um dispositivo de transferência de dados, sem relação com capacidade de computação.",
    },
  },
  {
    id: 57,
    domain: 3,
    category: "Storage",
    question:
      "Qual classe do Amazon S3 é indicada para dados <mark>acessados raramente</mark>, mas que precisam estar disponíveis <mark>em milissegundos</mark>?",
    options: {
      A: "S3 Standard",
      B: "S3 Glacier Deep Archive",
      C: "S3 Standard-Infrequent Access (S3 Standard-IA)",
      D: "Amazon EFS",
    },
    correctAnswer: "C",
    explanation:
      "A S3 Standard-IA tem custo de armazenamento menor que o S3 Standard, com taxa de recuperação por GB e acesso em milissegundos. Glacier Deep Archive tem recuperação de horas e não é indicada aqui.",
    optionNotes: {
      A: "Errada. O S3 Standard é para dados de acesso frequente; a classe Infrequent Access custa menos para dados raros.",
      B: "Errada. O Glacier Deep Archive tem recuperação em horas, o que não atende a acesso em milissegundos.",
      C: "Correta. A S3 Standard-IA é barata para dados raros e oferece acesso em milissegundos.",
      D: "Errada. O Amazon EFS é um sistema de arquivos, e não uma classe de armazenamento de objetos do S3.",
    },
  },
  {
    id: 58,
    domain: 3,
    category: "Storage",
    question:
      "<mark>Várias instâncias Linux</mark> precisam <mark>compartilhar o mesmo sistema de arquivos NFS</mark> ao mesmo tempo. Qual serviço atende a esse requisito?",
    options: {
      A: "Amazon EBS",
      B: "Instance Store",
      C: "Amazon S3 Glacier",
      D: "Amazon EFS",
    },
    correctAnswer: "D",
    explanation:
      "O Amazon EFS é um sistema de arquivos NFS gerenciado que pode ser montado por várias instâncias ao mesmo tempo. O EBS é anexado a uma instância por vez, na maioria dos casos.",
    optionNotes: {
      A: "Errada. O EBS é um volume de bloco normalmente anexado a uma única instância por vez.",
      B: "Errada. O Instance Store é local, efêmero e não é compartilhado entre instâncias.",
      C: "Errada. O S3 Glacier é armazenamento de arquivamento, não um sistema de arquivos montável.",
      D: "Correta. O EFS é um sistema de arquivos NFS compartilhado, montado por várias instâncias simultaneamente.",
    },
  },
  {
    id: 59,
    domain: 3,
    category: "Storage",
    question:
      "Um volume <mark>Amazon EBS</mark> pode ser anexado a uma instância EC2 em qual <mark>escopo</mark>?",
    options: {
      A: "Qualquer Region, simultaneamente",
      B: "Múltiplas Regions ao mesmo tempo",
      C: "Uma única Availability Zone",
      D: "Edge locations",
    },
    correctAnswer: "C",
    explanation:
      "Um volume EBS existe em uma única Availability Zone e só pode ser anexado a instâncias naquela mesma AZ. Para mover dados para outra AZ, é preciso criar um snapshot.",
    optionNotes: {
      A: "Errada. O EBS é restrito a uma Availability Zone; não é anexado a instâncias de qualquer Region.",
      B: "Errada. Um volume EBS não atravessa Regions; para isso é preciso copiar um snapshot.",
      C: "Correta. O volume EBS fica em uma AZ e só é anexado a instâncias daquela mesma zona.",
      D: "Errada. Edge locations são pontos de cache de CDN, e não local de volumes EBS.",
    },
  },
  {
    id: 60,
    domain: 3,
    category: "Storage",
    question:
      "Uma empresa precisa migrar <mark>80 TB</mark> de dados de um local com <mark>conectividade limitada</mark> para a AWS. Qual serviço é o mais indicado?",
    options: {
      A: "AWS Direct Connect",
      B: "Amazon Route 53",
      C: "AWS Snowball Edge",
      D: "AWS Storage Gateway",
    },
    correctAnswer: "C",
    explanation:
      "O AWS Snowball Edge é um dispositivo físico enviado ao cliente para carregar grandes volumes de dados localmente e devolvê-lo à AWS. Isso evita depender de uma rede lenta para transferir dezenas de terabytes.",
    optionNotes: {
      A: "Errada. O Direct Connect exige uma conexão de rede dedicada, que o cenário diz não existir.",
      B: "Errada. O Route 53 é um serviço de DNS, e não transfere dados.",
      C: "Correta. O Snowball Edge transfere grandes volumes de dados fisicamente, sem depender de uma rede limitada.",
      D: "Errada. O Storage Gateway conecta sistemas locais ao armazenamento AWS pela rede, o que não resolve a limitação de conectividade.",
    },
  },
  {
    id: 61,
    domain: 3,
    category: "Database",
    question:
      "Uma aplicação precisa de um banco <mark>NoSQL</mark> com latência de <mark>milissegundos de um dígito</mark> em escala massiva. Qual serviço atende a esse requisito?",
    options: {
      A: "Amazon RDS",
      B: "Amazon Redshift",
      C: "Amazon Neptune",
      D: "Amazon DynamoDB",
    },
    correctAnswer: "D",
    explanation:
      "O Amazon DynamoDB é um banco NoSQL totalmente gerenciado, de chave-valor e documentos, com latência de milissegundos de um dígito em grande escala.",
    optionNotes: {
      A: "Errada. O Amazon RDS é um banco relacional, e não um NoSQL de chave-valor.",
      B: "Errada. O Amazon Redshift é um data warehouse para análises, e não um banco de baixa latência para aplicações.",
      C: "Errada. O Amazon Neptune é um banco de grafos, voltado a relacionamentos entre dados.",
      D: "Correta. O DynamoDB é NoSQL gerenciado, com latência de milissegundos de um dígito em escala massiva.",
    },
  },
  {
    id: 62,
    domain: 3,
    category: "Database",
    question:
      "Uma empresa quer executar <mark>análises complexas</mark> sobre petabytes de dados históricos em um <mark>data warehouse</mark>. Qual serviço é o indicado?",
    options: {
      A: "Amazon Aurora",
      B: "Amazon Redshift",
      C: "Amazon ElastiCache",
      D: "Amazon DynamoDB",
    },
    correctAnswer: "B",
    explanation:
      "O Amazon Redshift é um data warehouse colunar, otimizado para consultas analíticas sobre grandes volumes de dados. Os demais serviços são voltados a transações ou cache.",
    optionNotes: {
      A: "Errada. O Amazon Aurora é um banco relacional voltado a transações, não a análises em petabytes.",
      B: "Correta. O Redshift é um data warehouse otimizado para análises complexas sobre grandes volumes.",
      C: "Errada. O ElastiCache é cache em memória para respostas rápidas, e não para análises históricas.",
      D: "Errada. O DynamoDB é NoSQL para acesso de baixa latência por chave, e não para análises complexas.",
    },
  },
  {
    id: 63,
    domain: 3,
    category: "Database",
    question:
      "Um banco relacional <mark>compatível com MySQL e PostgreSQL</mark> precisa de <mark>alta disponibilidade</mark> e desempenho superior ao MySQL padrão. Qual serviço atende a essa necessidade?",
    options: {
      A: "Amazon DynamoDB",
      B: "Amazon EFS",
      C: "Amazon Neptune",
      D: "Amazon Aurora",
    },
    correctAnswer: "D",
    explanation:
      "O Amazon Aurora é um banco relacional compatível com MySQL e PostgreSQL, com armazenamento distribuído em várias AZs e desempenho superior, segundo a AWS, ao MySQL padrão.",
    optionNotes: {
      A: "Errada. O DynamoDB é NoSQL e não é compatível com MySQL nem com PostgreSQL.",
      B: "Errada. O EFS é um sistema de arquivos compartilhado, e não um banco de dados relacional.",
      C: "Errada. O Neptune é um banco de grafos, e não é compatível com MySQL ou PostgreSQL.",
      D: "Correta. O Aurora é compatível com MySQL e PostgreSQL, com alta disponibilidade e desempenho superior.",
    },
  },
  {
    id: 64,
    domain: 3,
    category: "Management & Governance",
    question:
      "Uma equipe quer coletar <mark>métricas</mark> e criar <mark>alarmes</mark> sobre o uso de CPU de instâncias EC2. Qual serviço faz isso?",
    options: {
      A: "AWS CloudTrail",
      B: "AWS Config",
      C: "AWS Artifact",
      D: "Amazon CloudWatch",
    },
    correctAnswer: "D",
    explanation:
      "O Amazon CloudWatch coleta métricas e logs, cria dashboards e alarmes. O CloudTrail registra chamadas de API, e não métricas de desempenho.",
    optionNotes: {
      A: "Errada. O CloudTrail registra chamadas de API, e não coleta métricas de uso de CPU.",
      B: "Errada. O AWS Config registra configurações de recursos, e não métricas de desempenho.",
      C: "Errada. O AWS Artifact fornece relatórios de conformidade, sem monitorar instâncias.",
      D: "Correta. O CloudWatch coleta métricas como CPU e dispara alarmes com base nelas.",
    },
  },
  {
    id: 65,
    domain: 3,
    category: "Management & Governance",
    question:
      "Uma empresa quer descobrir <mark>quem criou uma instância EC2</mark> e <mark>quando</mark> isso aconteceu. Qual serviço registra essas chamadas de API?",
    options: {
      A: "Amazon CloudWatch",
      B: "AWS CloudTrail",
      C: "AWS Budgets",
      D: "AWS Trusted Advisor",
    },
    correctAnswer: "B",
    explanation:
      "O AWS CloudTrail registra cada chamada de API, com identidade, horário e origem. Ele é a fonte para responder quem fez o quê e quando.",
    optionNotes: {
      A: "Errada. O CloudWatch monitora métricas e logs de aplicações, mas não registra quem chamou a API.",
      B: "Correta. O CloudTrail registra a identidade, o horário e a origem de cada chamada de API.",
      C: "Errada. O AWS Budgets acompanha gastos, sem registrar ações na conta.",
      D: "Errada. O Trusted Advisor faz recomendações de boas práticas, sem registrar quem criou recursos.",
    },
  },
  {
    id: 66,
    domain: 3,
    category: "Management & Governance",
    question:
      "Qual serviço fornece <mark>recomendações de boas práticas</mark> sobre custo, desempenho, segurança, tolerância a falhas e <mark>limites de serviço</mark>, com base em verificações do seu ambiente?",
    options: {
      A: "AWS Trusted Advisor",
      B: "AWS Artifact",
      C: "AWS Glue",
      D: "Amazon Macie",
    },
    correctAnswer: "A",
    explanation:
      "O AWS Trusted Advisor analisa o ambiente com verificações em cinco categorias: custo, desempenho, segurança, tolerância a falhas e limites de serviço. O conjunto completo de verificações depende do plano de suporte.",
    optionNotes: {
      A: "Correta. O Trusted Advisor verifica o ambiente e recomenda ações de custo, desempenho, segurança e limites.",
      B: "Errada. O AWS Artifact entrega relatórios de conformidade, e não faz recomendações sobre o ambiente.",
      C: "Errada. O AWS Glue é um serviço de integração e preparação de dados, sem recomendações de boas práticas.",
      D: "Errada. O Amazon Macie descobre dados sensíveis em S3, sem avaliar boas práticas gerais.",
    },
  },
  {
    id: 67,
    domain: 3,
    category: "Networking",
    question:
      "Para que uma sub-rede seja considerada <mark>pública</mark>, sua route table deve ter uma rota <mark>0.0.0.0/0</mark> apontando para qual componente?",
    options: {
      A: "Internet Gateway",
      B: "NAT Gateway",
      C: "VPC Peering",
      D: "Transit Gateway",
    },
    correctAnswer: "A",
    explanation:
      "Uma sub-rede é pública quando sua route table aponta 0.0.0.0/0 para um Internet Gateway. O NAT Gateway permite saída para a internet a partir de sub-redes privadas, sem entrada.",
    optionNotes: {
      A: "Correta. A rota 0.0.0.0/0 para o Internet Gateway torna a sub-rede pública.",
      B: "Errada. O NAT Gateway permite saída para a internet em sub-redes privadas, sem tornar a sub-rede pública.",
      C: "Errada. VPC Peering conecta duas VPCs entre si, e não dá acesso à internet.",
      D: "Errada. O Transit Gateway conecta várias VPCs e redes, sem torná-las públicas.",
    },
  },
  {
    id: 68,
    domain: 3,
    category: "Networking",
    question:
      "Instâncias em uma <mark>sub-rede privada</mark> precisam baixar atualizações da internet, mas <mark>não podem aceitar conexões de entrada</mark> vindas dela. Qual componente atende a esse requisito?",
    options: {
      A: "Internet Gateway",
      B: "Elastic IP",
      C: "NAT Gateway",
      D: "Network ACL",
    },
    correctAnswer: "C",
    explanation:
      "O NAT Gateway, em uma sub-rede pública, permite que instâncias privadas iniciem conexões de saída para a internet, bloqueando conexões de entrada iniciadas de fora.",
    optionNotes: {
      A: "Errada. O Internet Gateway liga a sub-rede à internet nos dois sentidos, o que não atende à restrição de entrada.",
      B: "Errada. Um Elastic IP é um endereço público fixo, e não permite saída de uma sub-rede privada.",
      C: "Correta. O NAT Gateway permite saída para a internet e bloqueia conexões de entrada iniciadas de fora.",
      D: "Errada. A Network ACL filtra tráfego, mas não fornece saída para a internet a partir de sub-redes privadas.",
    },
  },
  {
    id: 69,
    domain: 3,
    category: "Networking",
    question:
      "Uma empresa tem <mark>20 VPCs</mark> que precisam se comunicar de forma <mark>centralizada</mark>. Qual serviço simplifica essa conectividade com um hub de roteamento?",
    options: {
      A: "Security Group",
      B: "Elastic IP",
      C: "Amazon CloudFront",
      D: "AWS Transit Gateway",
    },
    correctAnswer: "D",
    explanation:
      "O AWS Transit Gateway funciona como um hub central que conecta muitas VPCs e redes on-premises. Com VPC peering, seria preciso criar uma conexão para cada par de VPCs.",
    optionNotes: {
      A: "Errada. Security Groups controlam tráfego de instâncias, e não conectam VPCs entre si.",
      B: "Errada. Elastic IP é um endereço público fixo, sem função de conectividade entre VPCs.",
      C: "Errada. O CloudFront é uma CDN para entrega de conteúdo, e não conecta VPCs.",
      D: "Correta. O Transit Gateway é um hub central que conecta muitas VPCs, sem criar conexões ponto a ponto.",
    },
  },
  {
    id: 70,
    domain: 3,
    category: "Networking",
    question:
      "Uma empresa precisa de uma <mark>conexão de rede dedicada</mark> entre o data center e a AWS, com <mark>latência baixa e desempenho consistente</mark>. Qual serviço atende a esse requisito?",
    options: {
      A: "AWS Direct Connect",
      B: "AWS Site-to-Site VPN pela internet pública",
      C: "Amazon CloudFront",
      D: "AWS Global Accelerator",
    },
    correctAnswer: "A",
    explanation:
      "O AWS Direct Connect é uma conexão física dedicada entre o data center e a AWS, com desempenho mais previsível que a internet pública.",
    optionNotes: {
      A: "Correta. O Direct Connect é uma conexão dedicada, com latência e desempenho mais consistentes.",
      B: "Errada. A VPN usa a internet pública, sujeita a variações de latência e de desempenho.",
      C: "Errada. O CloudFront é uma CDN para entrega de conteúdo, e não conecta o data center à AWS.",
      D: "Errada. O Global Accelerator melhora o caminho de rede para usuários via internet, sem ser uma conexão dedicada.",
    },
  },
  {
    id: 71,
    domain: 3,
    category: "Networking",
    question:
      "Uma filial precisa se conectar rapidamente a uma VPC com <mark>criptografia IPsec</mark> sobre a <mark>internet pública</mark>. Qual opção atende ao requisito?",
    options: {
      A: "AWS Direct Connect",
      B: "Amazon Route 53 Resolver",
      C: "VPC gateway endpoint",
      D: "AWS Site-to-Site VPN",
    },
    correctAnswer: "D",
    explanation:
      "A AWS Site-to-Site VPN cria túneis IPsec criptografados sobre a internet pública entre a filial e a VPC. É uma solução rápida de configurar, sem circuito dedicado.",
    optionNotes: {
      A: "Errada. O Direct Connect é um circuito dedicado, e não trafega pela internet pública com IPsec.",
      B: "Errada. O Route 53 Resolver resolve consultas DNS entre redes, sem criar túneis criptografados.",
      C: "Errada. Um VPC endpoint dá acesso privado a serviços AWS, e não conecta uma filial à VPC.",
      D: "Correta. A Site-to-Site VPN usa túneis IPsec criptografados sobre a internet pública.",
    },
  },
  {
    id: 72,
    domain: 3,
    category: "Networking",
    question:
      "Uma instância em uma <mark>sub-rede privada</mark> precisa acessar o Amazon S3 <mark>sem passar pela internet pública</mark>. Qual recurso atende a esse requisito?",
    options: {
      A: "Internet Gateway",
      B: "NAT Gateway",
      C: "Gateway VPC endpoint para o Amazon S3",
      D: "Elastic IP",
    },
    correctAnswer: "C",
    explanation:
      "O gateway VPC endpoint para o S3 cria uma rota privada dentro da rede AWS até o S3, sem sair pela internet pública nem usar NAT.",
    optionNotes: {
      A: "Errada. O Internet Gateway encaminha o tráfego pela internet pública, o que o cenário quer evitar.",
      B: "Errada. O NAT Gateway ainda envia o tráfego para a internet, mesmo que a instância seja privada.",
      C: "Correta. O gateway VPC endpoint leva o tráfego ao S3 pela rede interna da AWS, sem internet pública.",
      D: "Errada. Um Elastic IP é um endereço público, o que vai contra o acesso sem internet pública.",
    },
  },
  {
    id: 73,
    domain: 3,
    category: "Networking",
    question:
      "Qual serviço de <mark>DNS gerenciado</mark> da AWS também permite roteamento baseado em <mark>health checks</mark>?",
    options: {
      A: "AWS Direct Connect",
      B: "Amazon Route 53",
      C: "Amazon CloudFront",
      D: "AWS Snowcone",
    },
    correctAnswer: "B",
    explanation:
      "O Amazon Route 53 é o serviço de DNS gerenciado da AWS. Ele oferece políticas de roteamento, como failover, que usam health checks para direcionar usuários apenas a endpoints saudáveis.",
    optionNotes: {
      A: "Errada. O Direct Connect é uma conexão de rede dedicada, e não um serviço de DNS.",
      B: "Correta. O Route 53 é DNS gerenciado e usa health checks para roteamento de failover.",
      C: "Errada. O CloudFront é uma CDN, e não faz roteamento de DNS com health checks.",
      D: "Errada. O Snowcone é um dispositivo portátil de transferência de dados.",
    },
  },
  {
    id: 74,
    domain: 3,
    category: "Compute",
    question:
      "Um pequeno site WordPress precisa ser hospedado com <mark>preço fixo</mark> e <mark>configuração simplificada</mark>. Qual serviço é o mais indicado?",
    options: {
      A: "Amazon EKS",
      B: "Amazon Lightsail",
      C: "AWS Outposts",
      D: "Amazon Redshift",
    },
    correctAnswer: "B",
    explanation:
      "O Amazon Lightsail oferece servidores virtuais com preço mensal previsível e aplicações pré-configuradas, como WordPress, em um painel simples.",
    optionNotes: {
      A: "Errada. O EKS é um Kubernetes gerenciado, complexo demais para um site simples.",
      B: "Correta. O Lightsail traz preço fixo e aplicações prontas, como WordPress, com configuração simplificada.",
      C: "Errada. O Outposts leva infraestrutura AWS para o data center do cliente, uma solução de alto porte.",
      D: "Errada. O Redshift é um data warehouse para análises, e não hospeda sites.",
    },
  },
  {
    id: 75,
    domain: 3,
    category: "Compute",
    question:
      "Uma equipe quer fazer deploy de aplicações web em <mark>Java ou Python</mark> <mark>sem configurar manualmente</mark> EC2, Elastic Load Balancing e Auto Scaling. Qual serviço atende a esse requisito?",
    options: {
      A: "AWS Batch",
      B: "AWS Elastic Beanstalk",
      C: "Amazon S3 Glacier",
      D: "AWS Snowball",
    },
    correctAnswer: "B",
    explanation:
      "O AWS Elastic Beanstalk provisiona automaticamente EC2, ELB e Auto Scaling para a aplicação enviada pela equipe, que continua com controle sobre o código e as configurações.",
    optionNotes: {
      A: "Errada. O AWS Batch executa jobs de processamento em lote, e não faz deploy de aplicações web.",
      B: "Correta. O Elastic Beanstalk provisiona EC2, ELB e Auto Scaling automaticamente para aplicações web.",
      C: "Errada. O S3 Glacier é armazenamento de arquivamento, sem relação com deploy de aplicações.",
      D: "Errada. O Snowball é um dispositivo para transferência de dados, sem relação com deploy de aplicações.",
    },
  },
  {
    id: 76,
    domain: 3,
    category: "Management & Governance",
    question:
      "Uma equipe precisa aplicar <mark>patches</mark> e executar comandos em muitas instâncias EC2 de forma <mark>centralizada</mark>. Qual serviço faz isso?",
    options: {
      A: "AWS Systems Manager",
      B: "AWS Shield",
      C: "Amazon Macie",
      D: "AWS Artifact",
    },
    correctAnswer: "A",
    explanation:
      "O AWS Systems Manager, com recursos como Patch Manager e Run Command, gerencia instâncias em escala a partir de um único lugar, sem acesso SSH individual.",
    optionNotes: {
      A: "Correta. O Systems Manager aplica patches e executa comandos em muitas instâncias de forma centralizada.",
      B: "Errada. O AWS Shield protege contra ataques DDoS, e não gerencia patches nem comandos.",
      C: "Errada. O Amazon Macie descobre dados sensíveis em S3, e não gerencia instâncias.",
      D: "Errada. O AWS Artifact fornece relatórios de conformidade, sem administrar instâncias.",
    },
  },
  {
    id: 77,
    domain: 3,
    category: "Networking",
    question:
      "Uma aplicação tem várias instâncias em múltiplas Availability Zones e precisa <mark>distribuir requisições HTTP</mark> entre elas, com <mark>health checks</mark>. Qual serviço atende a esse requisito?",
    options: {
      A: "AWS Global Accelerator",
      B: "Elastic Load Balancing (Application Load Balancer)",
      C: "Amazon CloudFront",
      D: "Amazon VPC Peering",
    },
    correctAnswer: "B",
    explanation:
      "O Application Load Balancer, do Elastic Load Balancing, distribui requisições HTTP e HTTPS entre alvos saudáveis em várias AZs, com health checks e roteamento na camada 7.",
    optionNotes: {
      A: "Errada. O Global Accelerator direciona tráfego entre Regions pela rede da AWS, sem atuar como balanceador HTTP.",
      B: "Correta. O Application Load Balancer distribui requisições HTTP entre alvos saudáveis em várias AZs.",
      C: "Errada. O CloudFront é uma CDN com cache de conteúdo, e não distribui requisições entre instâncias.",
      D: "Errada. VPC Peering conecta duas VPCs, sem distribuir requisições entre instâncias.",
    },
  },

  // ═════════ Domínio 4: Cobrança, Preços e Suporte ═════════

  {
    id: 7,
    domain: 4,
    category: "Pricing/Billing",
    question:
      "Uma empresa tem um sistema ERP com carga de trabalho <mark>estável e previsível</mark>, que ficará em execução <mark>24/7 pelos próximos 3 anos</mark>. Qual opção de compra do Amazon EC2 oferece o <mark>menor custo</mark> nesse cenário?",
    options: {
      A: "On-Demand Instances",
      B: "Spot Instances",
      C: "Reserved Instances",
      D: "Dedicated Hosts",
    },
    correctAnswer: "C",
    explanation:
      "Reserved Instances (assim como os Savings Plans) dão até 72% de desconto em relação ao On-Demand, em troca de um compromisso de 1 ou 3 anos, o que é ideal para cargas estáveis. Spot Instances são mais baratas, mas podem ser interrompidas, o que não serve para um ERP crítico.",
    optionNotes: {
      A: "Errada. On-Demand não tem desconto por compromisso e costuma ser a opção mais cara para uma carga 24/7 por 3 anos.",
      B: "Errada. Spot Instances podem ser interrompidas a qualquer momento, o que é arriscado para um ERP em produção.",
      C: "Correta. Reserved Instances com compromisso de 3 anos dão até 72% de desconto para cargas estáveis e previsíveis.",
      D: "Errada. Dedicated Hosts atendem a requisitos de licenciamento e conformidade e tendem a custar mais, não menos.",
    },
  },
  {
    id: 8,
    domain: 4,
    category: "Pricing/Billing",
    question:
      "Uma equipe de pesquisa executa jobs de processamento em lote que são <mark>tolerantes a interrupções</mark> e <mark>flexíveis quanto ao horário</mark> de execução. O objetivo é obter o <mark>menor custo possível</mark>. Qual opção de compra do Amazon EC2 é a mais indicada?",
    options: {
      A: "On-Demand Instances",
      B: "Reserved Instances",
      C: "Dedicated Instances",
      D: "Spot Instances",
    },
    correctAnswer: "D",
    explanation:
      "Spot Instances aproveitam a capacidade ociosa da AWS com até 90% de desconto em relação ao On-Demand. Em troca, a AWS pode retomar a instância com um aviso de 2 minutos, o que é aceitável para workloads tolerantes a falhas e flexíveis.",
    optionNotes: {
      A: "Errada. On-Demand é a opção sem desconto e não atende ao objetivo de menor custo possível.",
      B: "Errada. Reserved Instances exigem compromisso de 1 ou 3 anos, o que não combina com jobs pontuais e flexíveis.",
      C: "Errada. Dedicated Instances isolam o hardware por requisito de conformidade e custam mais, não menos.",
      D: "Correta. Spot Instances usam capacidade ociosa com até 90% de desconto; como o job tolera interrupção, o risco é aceitável.",
    },
  },
  {
    id: 78,
    domain: 4,
    category: "Pricing/Billing",
    question:
      "Uma empresa se compromete com um valor de uso por hora em USD por <mark>1 ou 3 anos</mark>, em troca de um <mark>desconto flexível</mark> que vale para EC2, Fargate e Lambda. Qual modelo de compra ela escolheu?",
    options: {
      A: "Spot Instances",
      B: "Dedicated Hosts",
      C: "Compute Savings Plans",
      D: "On-Demand Capacity Reservations",
    },
    correctAnswer: "C",
    explanation:
      "Compute Savings Plans oferecem desconto em troca de um compromisso de gasto por hora, e se aplicam a EC2, Fargate e Lambda, independentemente de região, família ou sistema operacional.",
    optionNotes: {
      A: "Errada. Spot Instances são instâncias ociosas e interrompíveis, sem compromisso de gasto.",
      B: "Errada. Dedicated Hosts dão um servidor físico dedicado, sem o modelo de desconto por compromisso.",
      C: "Correta. Compute Savings Plans têm desconto flexível para EC2, Fargate e Lambda, com compromisso de gasto por hora.",
      D: "Errada. On-Demand Capacity Reservations reservam capacidade, mas não oferecem desconto por compromisso.",
    },
  },
  {
    id: 79,
    domain: 4,
    category: "Pricing/Billing",
    question:
      "Qual programa da AWS oferece <mark>uso gratuito limitado</mark> de determinados serviços por <mark>12 meses</mark> após a criação da conta?",
    options: {
      A: "AWS Pricing Calculator",
      B: "AWS Savings Plans",
      C: "AWS Marketplace",
      D: "AWS Free Tier",
    },
    correctAnswer: "D",
    explanation:
      "O AWS Free Tier inclui ofertas de 12 meses para novas contas, com limites de uso em serviços como EC2 e S3, além de ofertas sempre gratuitas com limites mensais.",
    optionNotes: {
      A: "Errada. O AWS Pricing Calculator estima custos antes da implantação; ele não oferece uso gratuito de serviços.",
      B: "Errada. Savings Plans são um modelo de desconto por compromisso, e não um programa de uso gratuito.",
      C: "Errada. O AWS Marketplace vende software de terceiros, cobrado à parte, sem uso gratuito por 12 meses.",
      D: "Correta. O Free Tier oferece uso gratuito limitado de serviços por 12 meses para contas novas.",
    },
  },
  {
    id: 80,
    domain: 4,
    category: "Pricing/Billing",
    question:
      "Uma gestora quer visualizar os <mark>gastos mensais dos últimos 12 meses por serviço</mark> e <mark>prever custos futuros</mark>. Qual ferramenta atende a essa necessidade?",
    options: {
      A: "AWS Artifact",
      B: "AWS Cost Explorer",
      C: "AWS Config",
      D: "AWS Shield",
    },
    correctAnswer: "B",
    explanation:
      "O AWS Cost Explorer mostra o histórico de custos e uso e gera previsões de gastos futuros, com filtros por serviço, conta e tags.",
    optionNotes: {
      A: "Errada. O AWS Artifact fornece relatórios de conformidade, e não análises de custos.",
      B: "Correta. O Cost Explorer mostra o histórico de gastos por serviço e gera previsões de custos futuros.",
      C: "Errada. O AWS Config registra configurações de recursos, sem análise de gastos.",
      D: "Errada. O AWS Shield protege contra DDoS, sem relação com análise de custos.",
    },
  },
  {
    id: 81,
    domain: 4,
    category: "Pricing/Billing",
    question:
      "Uma empresa quer receber <mark>alertas</mark> quando o gasto mensal ultrapassar <mark>80% do orçamento</mark> definido. Qual serviço faz isso?",
    options: {
      A: "AWS Cost Explorer",
      B: "AWS Budgets",
      C: "AWS Organizations",
      D: "AWS Pricing Calculator",
    },
    correctAnswer: "B",
    explanation:
      "O AWS Budgets permite criar orçamentos de custo ou uso e enviar alertas quando os gastos reais ou previstos atingem um limite definido.",
    optionNotes: {
      A: "Errada. O Cost Explorer mostra e analisa gastos, mas não envia alertas de orçamento.",
      B: "Correta. O AWS Budgets envia alertas quando os gastos atingem o percentual do orçamento definido.",
      C: "Errada. O AWS Organizations agrupa contas e pode centralizar cobrança, sem alertas de orçamento.",
      D: "Errada. O Pricing Calculator estima custos antes da implantação, sem monitorar gastos reais.",
    },
  },
  {
    id: 82,
    domain: 4,
    category: "Pricing/Billing",
    question:
      "Antes de migrar, a equipe quer <mark>estimar o custo mensal</mark> de uma <mark>arquitetura na AWS</mark>. Qual ferramenta é a mais indicada?",
    options: {
      A: "AWS Cost Explorer",
      B: "AWS Budgets",
      C: "AWS Artifact",
      D: "AWS Pricing Calculator",
    },
    correctAnswer: "D",
    explanation:
      "O AWS Pricing Calculator estima custos de arquiteturas planejadas, antes de qualquer recurso ser criado. O Cost Explorer analisa gastos que já ocorreram.",
    optionNotes: {
      A: "Errada. O Cost Explorer analisa gastos já realizados, e não estima custos de uma arquitetura futura.",
      B: "Errada. O AWS Budgets monitora gastos e envia alertas, sem estimar o custo de uma arquitetura.",
      C: "Errada. O AWS Artifact fornece relatórios de conformidade, sem relação com estimativa de custos.",
      D: "Correta. O Pricing Calculator estima o custo de uma arquitetura planejada, antes da implantação.",
    },
  },
  {
    id: 83,
    domain: 4,
    category: "Pricing/Billing",
    question:
      "Uma empresa precisa de suporte <mark>24/7</mark> com tempo de resposta de <mark>15 minutos</mark> para problemas de produção <mark>críticos</mark>. Qual plano de suporte atende a esse requisito?",
    options: {
      A: "Developer",
      B: "Enterprise",
      C: "Business",
      D: "Basic",
    },
    correctAnswer: "B",
    explanation:
      "O plano Enterprise oferece resposta de 15 minutos para problemas de produção críticos, além de um Technical Account Manager dedicado. Os planos Business e inferiores não chegam a esse tempo de resposta.",
    optionNotes: {
      A: "Errada. O plano Developer tem horário comercial e não oferece resposta de 15 minutos em produção crítica.",
      B: "Correta. O Enterprise garante resposta de 15 minutos para problemas críticos de produção.",
      C: "Errada. O Business responde em até 1 hora para produção fora do ar, mas não chega a 15 minutos.",
      D: "Errada. O plano Basic não inclui suporte técnico por caso.",
    },
  },
  {
    id: 84,
    domain: 4,
    category: "Pricing/Billing",
    question:
      "Um time de desenvolvimento precisa de <mark>suporte técnico por e-mail em horário comercial</mark> e não tem <mark>sistemas de produção críticos</mark>. Qual plano é o mais adequado e econômico?",
    options: {
      A: "Enterprise",
      B: "Business",
      C: "Developer",
      D: "Basic",
    },
    correctAnswer: "C",
    explanation:
      "O plano Developer é pago e inclui suporte técnico por e-mail em horário comercial, adequado para ambientes de teste e desenvolvimento. O Business e o Enterprise são mais caros e voltados a produção.",
    optionNotes: {
      A: "Errada. O Enterprise é o plano mais caro, pensado para cargas de produção críticas.",
      B: "Errada. O Business inclui suporte 24/7 para produção, mais do que o time precisa e a um custo maior.",
      C: "Correta. O Developer inclui suporte por e-mail em horário comercial, a um custo menor para ambientes de teste.",
      D: "Errada. O plano Basic não inclui suporte técnico por caso, apenas fóruns e documentação.",
    },
  },
  {
    id: 85,
    domain: 4,
    category: "Pricing/Billing",
    question:
      "Qual plano de suporte é incluído <mark>automaticamente, sem custo adicional</mark>, em <mark>todas as contas AWS</mark>?",
    options: {
      A: "Basic",
      B: "Developer",
      C: "Business",
      D: "Enterprise",
    },
    correctAnswer: "A",
    explanation:
      "O plano Basic é gratuito e vem com todas as contas. Ele inclui acesso à documentação, fóruns, verificações básicas do Trusted Advisor e suporte de faturamento.",
    optionNotes: {
      A: "Correta. O plano Basic é gratuito e incluído em toda conta AWS.",
      B: "Errada. O Developer é pago e oferece suporte técnico por e-mail em horário comercial.",
      C: "Errada. O Business é um plano pago, com suporte 24/7 para produção.",
      D: "Errada. O Enterprise é o plano pago de maior nível de suporte.",
    },
  },
  {
    id: 86,
    domain: 4,
    category: "Pricing/Billing",
    question:
      "Uma empresa com <mark>15 contas AWS</mark> quer receber uma <mark>única fatura</mark> e compartilhar descontos por volume entre elas. Qual recurso atende a essa necessidade?",
    options: {
      A: "Cartões de crédito separados em cada conta",
      B: "Agregador do AWS Config",
      C: "AWS Organizations com cobrança consolidada",
      D: "Relatórios do AWS Artifact",
    },
    correctAnswer: "C",
    explanation:
      "Com o AWS Organizations e a cobrança consolidada, as contas-membro são faturadas em uma única conta pagadora, e o uso combinado pode gerar descontos por volume.",
    optionNotes: {
      A: "Errada. Cartões separados geram faturas separadas, o oposto do que a empresa quer.",
      B: "Errada. O agregador do AWS Config reúne dados de conformidade, sem relação com cobrança.",
      C: "Correta. A cobrança consolidada do AWS Organizations gera uma fatura única e compartilha descontos por volume.",
      D: "Errada. O AWS Artifact fornece relatórios de conformidade, e não faturas consolidadas.",
    },
  },
  {
    id: 87,
    domain: 4,
    category: "Pricing/Billing",
    question:
      "Uma empresa quer <mark>garantir capacidade de EC2 em uma Availability Zone específica</mark>, mesmo <mark>sem uso constante</mark>. Qual opção atende a esse requisito?",
    options: {
      A: "Savings Plan",
      B: "Spot Instances",
      C: "Regional Reserved Instances",
      D: "On-Demand Capacity Reservation",
    },
    correctAnswer: "D",
    explanation:
      "On-Demand Capacity Reservations reservam capacidade em uma AZ específica, garantindo que ela esteja disponível quando for necessária. Elas são cobradas pelo On-Demand, sem desconto automático.",
    optionNotes: {
      A: "Errada. Savings Plans dão desconto por compromisso de gasto, mas não reservam capacidade em uma AZ.",
      B: "Errada. Spot Instances podem ser interrompidas e não garantem capacidade.",
      C: "Errada. Regional Reserved Instances dão desconto, mas não reservam capacidade em uma AZ específica.",
      D: "Correta. A reserva de capacidade on-demand garante espaço em uma AZ específica, sem compromisso de longo prazo.",
    },
  },
  {
    id: 88,
    domain: 4,
    category: "Pricing/Billing",
    question:
      "Qual tipo de <mark>transferência de dados</mark> geralmente <mark>não gera cobrança</mark>?",
    options: {
      A: "Dados enviados da AWS para a internet",
      B: "Replicação entre Regions",
      C: "Dados enviados da internet para a AWS",
      D: "Tráfego entre Availability Zones",
    },
    correctAnswer: "C",
    explanation:
      "Em geral, o tráfego de entrada da internet para a AWS (data transfer in) não é cobrado. Saídas para a internet, replicação entre Regions e tráfego entre AZs são cobrados.",
    optionNotes: {
      A: "Errada. Dados que saem da AWS para a internet (data transfer out) são cobrados por GB.",
      B: "Errada. A replicação entre Regions gera cobrança de transferência de dados.",
      C: "Correta. O tráfego de entrada da internet para a AWS geralmente não é cobrado.",
      D: "Errada. O tráfego entre Availability Zones é cobrado por GB transferido.",
    },
  },
  {
    id: 89,
    domain: 4,
    category: "Pricing/Billing",
    question:
      "Uma empresa quer atribuir <mark>custos de cada projeto</mark> dentro de uma <mark>mesma conta AWS</mark>. Qual recurso permite isso?",
    options: {
      A: "Cost allocation tags",
      B: "Security Groups",
      C: "Route tables",
      D: "AWS Shield",
    },
    correctAnswer: "A",
    explanation:
      "Cost allocation tags são etiquetas de recursos ativadas no faturamento. Com elas, o Cost Explorer e o relatório de custos agrupam gastos por projeto, equipe ou ambiente.",
    optionNotes: {
      A: "Correta. Tags de alocação de custos agrupam os gastos por projeto no Cost Explorer e nos relatórios de faturamento.",
      B: "Errada. Security Groups controlam tráfego de rede, sem relação com atribuição de custos.",
      C: "Errada. Route tables definem o roteamento de tráfego, e não agrupam custos.",
      D: "Errada. O AWS Shield protege contra DDoS, sem relação com atribuição de custos.",
    },
  },
  {
    id: 90,
    domain: 4,
    category: "Pricing/Billing",
    question:
      "Qual serviço identifica instâncias EC2 <mark>superdimensionadas ou subutilizadas</mark> e recomenda um tamanho mais adequado para <mark>reduzir custos</mark>?",
    options: {
      A: "AWS Artifact",
      B: "AWS CloudHSM",
      C: "Amazon Route 53",
      D: "AWS Compute Optimizer",
    },
    correctAnswer: "D",
    explanation:
      "O AWS Compute Optimizer analisa o uso de recursos e recomenda tipos de instância mais adequados, o que ajuda a reduzir custos sem perder desempenho.",
    optionNotes: {
      A: "Errada. O AWS Artifact fornece relatórios de conformidade, sem recomendações de tamanho de instância.",
      B: "Errada. O CloudHSM é um módulo de hardware para chaves criptográficas, sem análise de custos.",
      C: "Errada. O Route 53 é um serviço de DNS, sem recomendações de tamanho de instância.",
      D: "Correta. O Compute Optimizer recomenda o tamanho ideal das instâncias com base no uso real.",
    },
  },
  {
    id: 91,
    domain: 4,
    category: "Pricing/Billing",
    question:
      "Qual é o <mark>modelo de cobrança</mark> do <mark>AWS Lambda</mark>?",
    options: {
      A: "Por hora de instância em execução",
      B: "Por GB armazenado por mês",
      C: "Por número de requisições e por GB-segundo de duração da execução",
      D: "Taxa fixa mensal por função",
    },
    correctAnswer: "C",
    explanation:
      "O Lambda cobra pelo número de requisições e pelo tempo de execução medido em GB-segundo, de acordo com a memória configurada. Não há cobrança por tempo ocioso.",
    optionNotes: {
      A: "Errada. O Lambda não tem instâncias em execução para cobrar por hora.",
      B: "Errada. Cobrança por GB armazenado é de serviços de armazenamento, como S3 e EBS.",
      C: "Correta. A cobrança do Lambda combina número de requisições com a duração em GB-segundo.",
      D: "Errada. O Lambda não tem taxa fixa mensal; a cobrança é por uso.",
    },
  },
  {
    id: 92,
    domain: 4,
    category: "Pricing/Billing",
    question:
      "Qual é o <mark>principal modelo de cobrança</mark> do <mark>Amazon S3 Standard</mark>?",
    options: {
      A: "Por hora de instância",
      B: "Por vCPU por mês",
      C: "Por licença de usuário",
      D: "Por GB armazenado por mês, mais requisições e transferência de dados para fora",
    },
    correctAnswer: "D",
    explanation:
      "No S3 Standard, o custo principal é o armazenamento por GB-mês. Também há cobrança por requisições e pela transferência de dados que saem da AWS.",
    optionNotes: {
      A: "Errada. O S3 não é cobrado por hora de instância, pois não há instância associada.",
      B: "Errada. Cobrança por vCPU é de serviços de computação, e não de armazenamento de objetos.",
      C: "Errada. O S3 não é cobrado por licença de usuário.",
      D: "Correta. O S3 Standard cobra por GB armazenado, além de requisições e transferência de dados para fora.",
    },
  },
  {
    id: 93,
    domain: 4,
    category: "Pricing/Billing",
    question:
      "Qual plano de <mark>suporte</mark> oferece um <mark>Technical Account Manager (TAM)</mark> dedicado?",
    options: {
      A: "Basic",
      B: "Enterprise",
      C: "Developer",
      D: "Business",
    },
    correctAnswer: "B",
    explanation:
      "O plano Enterprise inclui um Technical Account Manager dedicado, que acompanha a conta e ajuda a planejar a operação. Os planos Basic, Developer e Business não incluem TAM.",
    optionNotes: {
      A: "Errada. O Basic não inclui um Technical Account Manager dedicado.",
      B: "Correta. O Enterprise inclui um Technical Account Manager dedicado à conta.",
      C: "Errada. O Developer não inclui TAM; ele tem suporte por e-mail em horário comercial.",
      D: "Errada. O Business tem suporte 24/7, mas não um TAM dedicado como o Enterprise.",
    },
  },
  {
    id: 94,
    domain: 4,
    category: "Pricing/Billing",
    question:
      "Uma empresa quer reduzir o custo de longo prazo de um banco <mark>Amazon RDS</mark> com <mark>carga estável</mark>. Qual opção de compra atende a esse objetivo?",
    options: {
      A: "Spot Instances para RDS",
      B: "Dedicated Hosts",
      C: "Reserved Instances para RDS",
      D: "On-Demand sem compromisso",
    },
    correctAnswer: "C",
    explanation:
      "Reserved Instances também existem para RDS. Com compromisso de 1 ou 3 anos, o banco de carga estável custa bem menos que no On-Demand.",
    optionNotes: {
      A: "Errada. Spot Instances não são oferecidas para RDS, e interrupções não são aceitáveis em banco de produção.",
      B: "Errada. Dedicated Hosts são para EC2, não para RDS, e não reduzem custo de forma geral.",
      C: "Correta. Reserved Instances para RDS dão desconto por compromisso em bancos de carga estável.",
      D: "Errada. On-Demand não oferece desconto por compromisso e não é o menor custo de longo prazo.",
    },
  },
  {
    id: 95,
    domain: 4,
    category: "Pricing/Billing",
    question:
      "Qual modelo de compra do EC2 é mais indicado para um <mark>teste rápido de 2 horas</mark>, <mark>sem compromisso</mark>?",
    options: {
      A: "On-Demand Instances",
      B: "Reserved Instances de 3 anos",
      C: "Dedicated Hosts",
      D: "Savings Plan de 3 anos",
    },
    correctAnswer: "A",
    explanation:
      "On-Demand cobra por segundo ou hora de uso, sem compromisso. Para uso curto e pontual, é a opção mais econômica, já que os modelos com compromisso só compensam em uso contínuo.",
    optionNotes: {
      A: "Correta. On-Demand não exige compromisso e cobra apenas pelo tempo de uso.",
      B: "Errada. Reserved Instances de 3 anos exigem compromisso longo, o que não faz sentido para um teste de 2 horas.",
      C: "Errada. Dedicated Hosts são caros e pensados para licenciamento ou conformidade, não para testes rápidos.",
      D: "Errada. Savings Plan de 3 anos também exige compromisso longo, sem vantagem para uso de 2 horas.",
    },
  },
  {
    id: 96,
    domain: 4,
    category: "Pricing/Billing",
    question:
      "Qual ferramenta ajuda a <mark>comparar o custo total de propriedade (TCO)</mark> de um <mark>ambiente on-premises</mark> com a AWS?",
    options: {
      A: "AWS Cost Explorer",
      B: "AWS Artifact",
      C: "AWS TCO Calculator",
      D: "AWS Config",
    },
    correctAnswer: "C",
    explanation:
      "O AWS TCO Calculator compara os custos de infraestrutura local, como hardware, energia e pessoal, com o custo estimado na AWS, para apoiar a decisão de migração.",
    optionNotes: {
      A: "Errada. O Cost Explorer analisa gastos já realizados na AWS, e não compara com o ambiente local.",
      B: "Errada. O AWS Artifact fornece relatórios de conformidade, sem análise de custos.",
      C: "Correta. O TCO Calculator compara custos on-premises com a estimativa na AWS, para apoiar a decisão de migração.",
      D: "Errada. O AWS Config registra configurações de recursos, sem comparar custos.",
    },
  },
  {
    id: 97,
    domain: 4,
    category: "Pricing/Billing",
    question:
      "Qual recurso entrega um <mark>relatório detalhado de uso e custo</mark>, exportado em <mark>CSV ou Parquet</mark> para o Amazon S3?",
    options: {
      A: "AWS Budgets",
      B: "AWS Trusted Advisor",
      C: "AWS Artifact",
      D: "AWS Cost and Usage Report (CUR)",
    },
    correctAnswer: "D",
    explanation:
      "O AWS Cost and Usage Report é o relatório mais detalhado de custos e uso, entregue em um bucket S3 em formatos como CSV ou Parquet, para análise em ferramentas externas.",
    optionNotes: {
      A: "Errada. O AWS Budgets envia alertas de orçamento, sem gerar um relatório detalhado exportado para S3.",
      B: "Errada. O Trusted Advisor faz recomendações de boas práticas, sem relatório de custo detalhado.",
      C: "Errada. O AWS Artifact fornece relatórios de conformidade, e não de custo e uso.",
      D: "Correta. O CUR é o relatório mais detalhado de custo e uso, entregue em S3 em CSV ou Parquet.",
    },
  },
  {
    id: 98,
    domain: 4,
    category: "Pricing/Billing",
    question:
      "Qual é a <mark>principal forma de cobrança</mark> do <mark>Amazon EBS</mark>?",
    options: {
      A: "Por GB-mês de volume provisionado",
      B: "Por requisição feita ao volume",
      C: "Por hora de execução de função Lambda",
      D: "Taxa fixa por Region",
    },
    correctAnswer: "A",
    explanation:
      "O Amazon EBS é cobrado pelo volume provisionado, medido em GB-mês, independentemente de quanto espaço é efetivamente usado. Snapshots e I/O em alguns tipos também podem ser cobrados.",
    optionNotes: {
      A: "Correta. O EBS é cobrado por GB-mês do volume provisionado, mais snapshots e, em alguns tipos, IOPS.",
      B: "Errada. O EBS é cobrado pelo espaço provisionado, e não por requisição.",
      C: "Errada. Cobrança por execução de função é do Lambda, e não de volumes de armazenamento.",
      D: "Errada. O EBS não tem taxa fixa por Region; o custo depende do volume provisionado.",
    },
  },
  {
    id: 99,
    domain: 4,
    category: "Pricing/Billing",
    question:
      "Qual é o <mark>principal objetivo</mark> do <mark>AWS Marketplace</mark>?",
    options: {
      A: "Armazenar backups de longo prazo",
      B: "Monitorar logs de segurança",
      C: "Comprar e implantar software de terceiros na AWS",
      D: "Criar redes privadas virtuais",
    },
    correctAnswer: "C",
    explanation:
      "O AWS Marketplace é uma loja digital onde se encontram, compram e implantam softwares de fornecedores terceiros, com cobrança integrada à fatura AWS.",
    optionNotes: {
      A: "Errada. Backups são gerenciados por serviços como o AWS Backup, e não pelo Marketplace.",
      B: "Errada. Monitoramento de logs é feito por serviços como o CloudWatch e o GuardDuty.",
      C: "Correta. O Marketplace permite comprar e implantar software de terceiros com cobrança na fatura AWS.",
      D: "Errada. VPNs são criadas com a Site-to-Site VPN ou a VPC, e não pelo Marketplace.",
    },
  },
  {
    id: 100,
    domain: 4,
    category: "Pricing/Billing",
    question:
      "Uma empresa <mark>desliga suas instâncias de desenvolvimento</mark> à noite e nos fins de semana, <mark>pagando apenas pelo tempo em uso</mark>. Qual princípio de otimização de custos está sendo aplicado?",
    options: {
      A: "Vertical scaling para aumentar as instâncias",
      B: "Replicação em múltiplas Regions",
      C: "Uso de Dedicated Hosts",
      D: "Elasticity, desligando recursos quando não são necessários",
    },
    correctAnswer: "D",
    explanation:
      "Desligar recursos ociosos é um dos princípios de otimização de custos: a empresa paga somente pelo tempo de uso, aproveitando a elasticidade da nuvem.",
    optionNotes: {
      A: "Errada. Vertical scaling aumenta o tamanho das instâncias, o que aumenta o custo, e não o reduz.",
      B: "Errada. Replicar em várias Regions aumenta a disponibilidade, mas também aumenta os custos.",
      C: "Errada. Dedicated Hosts são servidores físicos dedicados e costumam custar mais, não menos.",
      D: "Correta. Desligar recursos ociosos aplica a elasticidade e reduz custos ao pagar só pelo uso.",
    },
  },
  {
    id: 101,
    domain: 3,
    category: "Machine Learning",
    question:
      "Um time de negócios quer um <mark>assistente de IA generativa</mark> que responda perguntas sobre os <mark>dados e processos internos</mark> da empresa e <mark>resuma documentos</mark>, sem que a equipe precise construir um modelo do zero. Qual serviço da AWS atende a esse requisito?",
    options: {
      A: "Amazon Comprehend",
      B: "Amazon Q",
      C: "Amazon SageMaker AI",
      D: "Amazon Textract",
    },
    correctAnswer: "B",
    explanation:
      "O Amazon Q é um assistente de IA generativa que responde perguntas e resume conteúdos com base em dados corporativos. A equipe usa o assistente pronto, sem construir ou treinar um modelo próprio.",
    optionNotes: {
      A: "Errada. O Amazon Comprehend analisa texto para extrair sentimento, entidades e idioma; não responde perguntas nem resume documentos.",
      B: "Correta. O Amazon Q é um assistente de IA generativa pronto para uso, que responde perguntas e resume conteúdos com base em dados corporativos.",
      C: "Errada. O Amazon SageMaker AI é uma plataforma para construir, treinar e implantar modelos de ML, o que exige que a equipe desenvolva a solução.",
      D: "Errada. O Amazon Textract extrai texto e dados de documentos digitalizados; não responde perguntas nem gera resumos.",
    },
  },
  {
    id: 102,
    domain: 2,
    category: "Security & Compliance",
    question:
      "Um auditor externo precisa de <mark>relatórios de conformidade da AWS</mark>, como o SOC 2, e de <mark>acordos legais</mark> assinados com a AWS. Onde a empresa deve buscar esses documentos?",
    options: {
      A: "AWS Config",
      B: "AWS Trusted Advisor",
      C: "AWS Artifact",
      D: "AWS Cost Explorer",
    },
    correctAnswer: "C",
    explanation:
      "O AWS Artifact é o portal de self-service que oferece relatórios de conformidade da AWS, como o SOC 2, e acordos legais, como o Business Associate Addendum (BAA), para download sob demanda.",
    optionNotes: {
      A: "Errada. O AWS Config avalia e registra a configuração dos recursos da conta; não entrega relatórios de conformidade da AWS.",
      B: "Errada. O AWS Trusted Advisor verifica boas práticas de custo, segurança e desempenho da conta; não fornece relatórios de auditoria da AWS.",
      C: "Correta. O AWS Artifact reúne relatórios de conformidade, como o SOC 2, e acordos legais para download sob demanda.",
      D: "Errada. O AWS Cost Explorer analisa gastos e tendências de custo; não contém documentos de conformidade.",
    },
  },
  {
    id: 103,
    domain: 3,
    category: "Networking",
    question:
      "Uma aplicação global precisa de <mark>endereços IP estáticos</mark> e <mark>baixa latência</mark> para usuários em vários continentes, com o tráfego roteado pela <mark>rede global da AWS</mark>. Qual serviço atende a esse requisito?",
    options: {
      A: "AWS Global Accelerator",
      B: "Amazon Route 53",
      C: "Amazon CloudFront",
      D: "AWS Direct Connect",
    },
    correctAnswer: "A",
    explanation:
      "O AWS Global Accelerator fornece endereços IP estáticos anycast e direciona o tráfego pela rede global da AWS até o endpoint saudável mais próximo, reduzindo a latência e melhorando a disponibilidade.",
    optionNotes: {
      A: "Correta. O Global Accelerator oferece IPs estáticos anycast e roteia o tráfego pela rede global da AWS para reduzir a latência.",
      B: "Errada. O Amazon Route 53 é um serviço de DNS; resolve nomes para IPs, mas não fornece IPs estáticos nem roteia o tráfego pela rede global.",
      C: "Errada. O Amazon CloudFront faz cache de conteúdo na borda; é indicado para conteúdo web, e não para IPs estáticos de tráfego arbitrário.",
      D: "Errada. O AWS Direct Connect cria uma conexão privada dedicada entre o on-premises e a AWS; não atende usuários globais pela internet.",
    },
  },
  {
    id: 104,
    domain: 4,
    category: "Pricing/Billing",
    question:
      "Uma empresa superdimensionou suas instâncias EC2 e <mark>paga por capacidade ociosa</mark>. Ela quer <mark>recomendações baseadas no uso real</mark> para escolher o <mark>tamanho certo</mark> de cada recurso e reduzir custos. Qual serviço atende a essa necessidade?",
    options: {
      A: "AWS Budgets",
      B: "AWS Pricing Calculator",
      C: "AWS Cost and Usage Report (CUR)",
      D: "AWS Compute Optimizer",
    },
    correctAnswer: "D",
    explanation:
      "O AWS Compute Optimizer analisa o histórico de uso de recursos como instâncias EC2 e recomenda tipos e tamanhos mais adequados, o que ajuda a reduzir custos sem perder desempenho.",
    optionNotes: {
      A: "Errada. O AWS Budgets define alertas quando gastos ou uso passam de limites; não recomenda o tamanho das instâncias.",
      B: "Errada. O AWS Pricing Calculator estima custos de arquiteturas planejadas; não analisa o uso real de recursos existentes.",
      C: "Errada. O AWS Cost and Usage Report (CUR) entrega dados detalhados de custo e uso; não gera recomendações de dimensionamento.",
      D: "Correta. O Compute Optimizer usa métricas de uso real para sugerir o tamanho certo dos recursos e reduzir custos.",
    },
  },
];
