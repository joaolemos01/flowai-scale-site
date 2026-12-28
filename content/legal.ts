import { site } from "./site";

export type LegalSection = {
  id: string;
  title: string;
  /** texto = parágrafo; lista = tópicos. Links em [texto](https://...) */
  body: (string | string[])[];
};

export type LegalDoc = {
  path: "/privacidade" | "/termos";
  title: string;
  description: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

const updated = "28 de dezembro de 2026";
const owner = `FlowAI Scale, de ${site.founder}, com base em ${site.location}`;

export const privacy: LegalDoc = {
  path: "/privacidade",
  title: "Política de privacidade",
  description: "Quais dados a FlowAI Scale usa, para quê, por quanto tempo e como pedir a exclusão.",
  updated,
  intro:
    "Aqui está, sem rodeio, quais dados a FlowAI Scale usa, para quê, por quanto tempo e como você pede para apagar.",
  sections: [
    {
      id: "quem-somos",
      title: "Quem cuida dos seus dados",
      body: [
        `Quem decide sobre os dados descritos aqui é a ${owner}. Seguimos a Lei Geral de Proteção de Dados (LGPD, Lei 13.709/2018).`,
      ],
    },
    {
      id: "visita-ao-site",
      title: "Quando você visita este site",
      body: [
        "Este site não usa cookies, não tem ferramenta de rastreamento ou de anúncio e não tem formulário de cadastro.",
        "Como em qualquer site, o servidor pode registrar dados técnicos do acesso, como endereço IP, horário e página aberta. Eles servem só para segurança e para resolver falhas.",
      ],
    },
    {
      id: "contato",
      title: "Quando você fala com a gente",
      body: [
        "Se você chama no WhatsApp ou no Instagram, recebemos seu nome de perfil, seu número ou usuário e o que você escrever ou enviar. Usamos isso para responder, montar proposta e prestar o serviço.",
        "Parte das conversas no WhatsApp pode ser respondida por um assistente de inteligência artificial. Você pode pedir para falar com uma pessoa a qualquer momento.",
      ],
    },
    {
      id: "empresas-que-procuramos",
      title: "Quando a gente procura a sua empresa",
      body: [
        "Podemos apresentar nossos serviços a empresas que encontramos no Google Maps. Usamos o que está público lá: nome, telefone, nota, fotos e avaliações do negócio. A base legal é o legítimo interesse.",
        [
          "Esses dados ficam guardados por até 30 dias. Se a conversa ainda estiver em andamento, nome e WhatsApp ficam até ela terminar.",
          "Depois disso ficam só o identificador e o link público do lugar no mapa, a situação do contato e um código que representa o celular, para não chamar de novo quem já foi chamado.",
          "Os textos das mensagens são apagados depois de 30 dias, menos as conversas de quem respondeu.",
          "Não quer receber mensagem? Responda que não tem interesse e o seu número não é mais chamado.",
        ],
      ],
    },
    {
      id: "clientes",
      title: "Quando você vira cliente",
      body: [
        "Usamos os dados necessários para o serviço contratado: contato, dados para registrar o domínio em seu nome, comprovante de pagamento e o conteúdo que você enviar para o projeto. Eles ficam guardados enquanto durar o serviço e pelo prazo que a lei exigir depois.",
      ],
    },
    {
      id: "aplicativo-de-postagem",
      title: "Nosso aplicativo de postagem nas redes",
      body: [
        "A FlowAI Scale tem um aplicativo próprio que publica os nossos vídeos nas nossas contas do Instagram, do Facebook, do YouTube e do TikTok. Ele é de uso interno: não oferece login ao público.",
        [
          "Ele acessa apenas contas e páginas da própria FlowAI Scale.",
          "Ele envia o vídeo e o texto da publicação e lê se a publicação deu certo.",
          "Ele não coleta, não guarda e não vende dados de seguidores, de quem comenta nem de outras contas.",
          "As autorizações de acesso ficam em ambiente protegido e podem ser retiradas a qualquer momento nas configurações de cada rede.",
        ],
        "O envio ao YouTube usa os serviços de API do YouTube, sujeitos à [Política de Privacidade do Google](https://policies.google.com/privacy). O acesso pode ser retirado na [página de permissões da Conta Google](https://myaccount.google.com/permissions).",
      ],
    },
    {
      id: "com-quem-compartilhamos",
      title: "Com quem os dados são compartilhados",
      body: [
        "Não vendemos dados. Eles passam apenas pelos serviços que usamos para trabalhar:",
        [
          "Hospedagem do site, dos sistemas e registro de domínios.",
          "WhatsApp, Instagram e Facebook, da Meta, para conversar e publicar.",
          "Anthropic, que fornece a inteligência artificial do assistente.",
          "Google, para mapa, arquivos e publicação no YouTube.",
        ],
        "Alguns desses serviços guardam dados fora do Brasil. Também podemos entregar dados quando a lei ou uma ordem judicial obrigar.",
      ],
    },
    {
      id: "seus-direitos",
      title: "Seus direitos",
      body: [
        "Você pode pedir para confirmar se temos dados seus, ver, corrigir, levar para outro lugar ou apagar. Também pode ser contra um uso, retirar um consentimento e reclamar na Autoridade Nacional de Proteção de Dados (ANPD).",
      ],
    },
    {
      id: "exclusao-de-dados",
      title: "Como pedir a exclusão dos seus dados",
      body: [
        "Mande uma mensagem pelo WhatsApp ou pelo Instagram, nos contatos do fim desta página, com o texto “Quero apagar meus dados” e o número ou usuário que você usou para falar com a gente.",
        "Respondemos em até 15 dias. Cópias de segurança do sistema são trocadas sozinhas, e os dados somem delas em até 7 dias depois da exclusão. O que a lei obriga a guardar, como registro de pagamento, fica só pelo prazo exigido.",
      ],
    },
    {
      id: "mudancas",
      title: "Mudanças nesta política",
      body: ["Se algo mudar, esta página é atualizada e a data do topo muda junto."],
    },
  ],
};

export const terms: LegalDoc = {
  path: "/termos",
  title: "Termos de serviço",
  description: "As regras de uso do site e dos serviços da FlowAI Scale.",
  updated,
  intro: "Estas são as regras de uso deste site e dos serviços da FlowAI Scale. Ao usar, você concorda com elas.",
  sections: [
    {
      id: "quem-somos",
      title: "Quem somos",
      body: [`Este site e os serviços descritos aqui são oferecidos pela ${owner}.`],
    },
    {
      id: "o-que-fazemos",
      title: "O que fazemos",
      body: [
        "Criamos sites, automações, agentes de inteligência artificial e sistemas sob medida. O site apresenta esses serviços e alguns projetos. Ele não vende nada diretamente: a contratação é feita por conversa.",
      ],
    },
    {
      id: "contratacao",
      title: "Como funciona a contratação",
      body: [
        "Escopo, preço, prazo e forma de pagamento são combinados por escrito com cada cliente antes de começar, inclusive por mensagem. Se o que foi combinado for diferente destes termos, vale o combinado.",
        "Prévias e demonstrações servem para você avaliar o trabalho. Elas não obrigam ninguém a contratar.",
      ],
    },
    {
      id: "sua-parte",
      title: "A sua parte",
      body: [
        [
          "Enviar informações verdadeiras e só conteúdo que você tem direito de usar.",
          "Não usar o site nem os serviços para fraude, envio de spam, invasão ou qualquer coisa ilegal.",
          "Não tentar derrubar, burlar a segurança ou copiar os sistemas.",
        ],
      ],
    },
    {
      id: "inteligencia-artificial",
      title: "Uso de inteligência artificial",
      body: [
        "Usamos inteligência artificial em parte do atendimento e da produção de conteúdo. Ela pode errar. Antes de tomar uma decisão importante, confirme a informação com uma pessoa da FlowAI Scale.",
      ],
    },
    {
      id: "aplicativo-de-postagem",
      title: "Aplicativo de postagem",
      body: [
        "Nosso aplicativo de postagem é de uso interno e publica apenas conteúdo da FlowAI Scale, nas contas da própria FlowAI Scale no Instagram, no Facebook, no YouTube e no TikTok. Ele não está aberto ao público.",
        "Ele segue as regras de cada rede, incluindo os [Termos de Serviço do YouTube](https://www.youtube.com/t/terms).",
      ],
    },
    {
      id: "conteudo",
      title: "De quem é o conteúdo",
      body: [
        "A marca, os textos, as imagens, os personagens e os vídeos deste site são da FlowAI Scale ou usados com autorização ou licença. Peça permissão antes de usar em outro lugar. O que é de cada cliente continua sendo do cliente.",
      ],
    },
    {
      id: "limites",
      title: "Limites",
      body: [
        "Trabalhamos para manter tudo no ar, mas não prometemos que o site nunca vai falhar. Também não controlamos serviços de terceiros, como redes sociais, WhatsApp e hospedagem, nem os sites para os quais apontamos.",
        "Nada aqui tira direitos que a lei garante a você, como os do Código de Defesa do Consumidor.",
      ],
    },
    {
      id: "privacidade",
      title: "Privacidade",
      body: [`O uso de dados pessoais está explicado na [Política de privacidade](https://${site.domain}/privacidade).`],
    },
    {
      id: "mudancas",
      title: "Mudanças e lei aplicável",
      body: [
        "Podemos atualizar estes termos, e a data do topo mostra a última versão. Contratos já fechados seguem o que foi combinado. Valem as leis do Brasil.",
      ],
    },
  ],
};
