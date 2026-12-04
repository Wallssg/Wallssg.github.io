/*
 * Mock de API em memória para demonstração estática do Protótipo 2 (Clínica Vida Plena).
 * Arquivo gerado automaticamente por prototipos/gerar_demos_estaticas.py.
 */
(function () {
  const STATUS_TRIAGEM = [
  "Recebida",
  "Conferência de documentos",
  "Agendada",
  "Concluída",
  "Pendência de documentos"
];
  const STATUS_DOCUMENTOS = [
  "Completos",
  "Guia pendente",
  "Carteirinha pendente",
  "Pedido médico pendente"
];
  const SEED_INICIAL = [
  {
    "id": 8,
    "protocolo": "CL-008",
    "paciente_nome": "André Luiz Cardoso",
    "contato_curto": "(19) 99000-1108",
    "convenio": "Bradesco Saúde",
    "especialidade": "Cardiologia",
    "tipo_solicitacao": "Retorno com exames",
    "status_documentos": "Completos",
    "prioridade": "Preferencial",
    "status": "Conferência de documentos",
    "previsao_retorno": "02/12/2026",
    "observacao_publica": "Documentação em conferência pela equipe de atendimento.",
    "nota_interna": "Aguardando confirmação de encaixe na agenda.",
    "atualizado_em": "30/11/2026 15:15",
    "eventos": [
      {
        "status": "Recebida",
        "descricao": "Solicitação de retorno recebida.",
        "criado_em": "30/11/2026 09:05"
      },
      {
        "status": "Conferência de documentos",
        "descricao": "Documentos recebidos e em análise administrativa.",
        "criado_em": "30/11/2026 15:15"
      }
    ]
  },
  {
    "id": 7,
    "protocolo": "CL-007",
    "paciente_nome": "Camila Ribeiro Teixeira",
    "contato_curto": "(19) 99000-1107",
    "convenio": "Unimed Regional",
    "especialidade": "Nutrição",
    "tipo_solicitacao": "Avaliação inicial",
    "status_documentos": "Completos",
    "prioridade": "Normal",
    "status": "Agendada",
    "previsao_retorno": "03/12/2026",
    "observacao_publica": "Consulta agendada para quarta-feira às 14:00.",
    "nota_interna": "Confirmar presença 24h antes.",
    "atualizado_em": "30/11/2026 13:00",
    "eventos": [
      {
        "status": "Recebida",
        "descricao": "Solicitação registrada na recepção.",
        "criado_em": "28/11/2026 11:20"
      },
      {
        "status": "Conferência de documentos",
        "descricao": "Documentação completa e aprovada.",
        "criado_em": "29/11/2026 09:40"
      },
      {
        "status": "Agendada",
        "descricao": "Agendado para 03/12/2026 às 14:00.",
        "criado_em": "30/11/2026 13:00"
      }
    ]
  },
  {
    "id": 6,
    "protocolo": "CL-006",
    "paciente_nome": "Eduardo Martins Rocha",
    "contato_curto": "(19) 99000-1106",
    "convenio": "Particular",
    "especialidade": "Clínica Geral",
    "tipo_solicitacao": "Consulta inicial",
    "status_documentos": "Completos",
    "prioridade": "Normal",
    "status": "Recebida",
    "previsao_retorno": "02/12/2026",
    "observacao_publica": "Solicitação na fila para triagem da recepção.",
    "nota_interna": "Prefere atendimento no período da tarde.",
    "atualizado_em": "30/11/2026 18:10",
    "eventos": [
      {
        "status": "Recebida",
        "descricao": "Solicitação recebida e aguardando conferência inicial.",
        "criado_em": "30/11/2026 18:10"
      }
    ]
  },
  {
    "id": 5,
    "protocolo": "CL-005",
    "paciente_nome": "Patrícia Gomes Ferreira",
    "contato_curto": "(19) 99000-1105",
    "convenio": "Amil",
    "especialidade": "Fisioterapia",
    "tipo_solicitacao": "Pacote de sessões",
    "status_documentos": "Carteirinha pendente",
    "prioridade": "Preferencial",
    "status": "Pendência de documentos",
    "previsao_retorno": "04/12/2026",
    "observacao_publica": "Necessário reenviar foto legível da carteirinha do convênio.",
    "nota_interna": "Imagem recebida anteriormente estava cortada.",
    "atualizado_em": "30/11/2026 10:30",
    "eventos": [
      {
        "status": "Recebida",
        "descricao": "Solicitação de pacote recebida.",
        "criado_em": "29/11/2026 16:50"
      },
      {
        "status": "Pendência de documentos",
        "descricao": "Solicitado reenvio da carteirinha do convênio.",
        "criado_em": "30/11/2026 10:30"
      }
    ]
  },
  {
    "id": 4,
    "protocolo": "CL-004",
    "paciente_nome": "Lucas Henrique Barbosa",
    "contato_curto": "(19) 99000-1104",
    "convenio": "SulAmérica",
    "especialidade": "Oftalmologia",
    "tipo_solicitacao": "Exame complementar",
    "status_documentos": "Pedido médico pendente",
    "prioridade": "Urgente",
    "status": "Conferência de documentos",
    "previsao_retorno": "01/12/2026",
    "observacao_publica": "Documentação em validação junto à operadora.",
    "nota_interna": "Verificar se o pedido digital está legível.",
    "atualizado_em": "30/11/2026 16:45",
    "eventos": [
      {
        "status": "Recebida",
        "descricao": "Pedido registrado com prioridade urgente.",
        "criado_em": "30/11/2026 08:30"
      },
      {
        "status": "Conferência de documentos",
        "descricao": "Equipe administrativa conferindo anexos.",
        "criado_em": "30/11/2026 16:45"
      }
    ]
  },
  {
    "id": 3,
    "protocolo": "CL-003",
    "paciente_nome": "Fernanda Costa Neves",
    "contato_curto": "(19) 99000-1103",
    "convenio": "Particular",
    "especialidade": "Dermatologia",
    "tipo_solicitacao": "Retorno",
    "status_documentos": "Completos",
    "prioridade": "Normal",
    "status": "Concluída",
    "previsao_retorno": "29/11/2026",
    "observacao_publica": "Atendimento realizado e retorno encerrado.",
    "nota_interna": "Recepção confirmou comparecimento.",
    "atualizado_em": "29/11/2026 17:10",
    "eventos": [
      {
        "status": "Recebida",
        "descricao": "Solicitação de retorno registrada.",
        "criado_em": "26/11/2026 14:00"
      },
      {
        "status": "Conferência de documentos",
        "descricao": "Cadastro validado sem pendências.",
        "criado_em": "26/11/2026 16:20"
      },
      {
        "status": "Agendada",
        "descricao": "Consulta marcada para 29/11/2026 às 16:00.",
        "criado_em": "27/11/2026 09:00"
      },
      {
        "status": "Concluída",
        "descricao": "Atendimento concluído na unidade.",
        "criado_em": "29/11/2026 17:10"
      }
    ]
  },
  {
    "id": 2,
    "protocolo": "CL-002",
    "paciente_nome": "Roberto Almeida Prado",
    "contato_curto": "(19) 99000-1102",
    "convenio": "Bradesco Saúde",
    "especialidade": "Ortopedia",
    "tipo_solicitacao": "Consulta inicial",
    "status_documentos": "Guia pendente",
    "prioridade": "Normal",
    "status": "Pendência de documentos",
    "previsao_retorno": "03/12/2026",
    "observacao_publica": "Aguardando envio da guia assinada para concluir o agendamento.",
    "nota_interna": "Enviado lembrete pelo WhatsApp às 11h.",
    "atualizado_em": "30/11/2026 11:05",
    "eventos": [
      {
        "status": "Recebida",
        "descricao": "Solicitação recebida na fila de triagem.",
        "criado_em": "29/11/2026 10:15"
      },
      {
        "status": "Pendência de documentos",
        "descricao": "Falta guia do convênio atualizada para liberação.",
        "criado_em": "30/11/2026 11:05"
      }
    ]
  },
  {
    "id": 1,
    "protocolo": "CL-001",
    "paciente_nome": "Mariana Souza Lima",
    "contato_curto": "(19) 99000-1101",
    "convenio": "Unimed Regional",
    "especialidade": "Cardiologia",
    "tipo_solicitacao": "Autorização de exame",
    "status_documentos": "Completos",
    "prioridade": "Preferencial",
    "status": "Agendada",
    "previsao_retorno": "02/12/2026",
    "observacao_publica": "Atendimento confirmado para terça-feira às 09:30.",
    "nota_interna": "Guia autorizada pela operadora sem ressalvas.",
    "atualizado_em": "30/11/2026 14:20",
    "eventos": [
      {
        "status": "Recebida",
        "descricao": "Solicitação registrada pelo canal da clínica.",
        "criado_em": "28/11/2026 09:10"
      },
      {
        "status": "Conferência de documentos",
        "descricao": "Carteirinha e pedido médico conferidos pela recepção.",
        "criado_em": "28/11/2026 15:40"
      },
      {
        "status": "Agendada",
        "descricao": "Horário confirmado para 02/12/2026 às 09:30.",
        "criado_em": "30/11/2026 14:20"
      }
    ]
  }
];

  let solicitacoes = clonar(SEED_INICIAL);

  function clonar(valor) {
    return JSON.parse(JSON.stringify(valor));
  }

  function agoraBr() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, "0");
    return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;
  }

  function jsonResponse(dados, status = 200) {
    return new Response(JSON.stringify(dados), {
      status,
      headers: { "Content-Type": "application/json; charset=utf-8" },
    });
  }

  function mascararNomePublico(nomeCompleto) {
    const limpo = String(nomeCompleto || "").trim();
    if (limpo === "Titular anonimizado") return "Titular anonimizado";
    const partes = limpo.split(/\s+/).filter(Boolean);
    if (!partes.length) return "Titular";
    if (partes.length === 1) return partes[0];
    return `${partes[0]} ${partes[partes.length - 1][0].toUpperCase()}.`;
  }

  function paraVisaoPublica(item) {
    return {
      protocolo: item.protocolo,
      paciente_mascarado: mascararNomePublico(item.paciente_nome),
      convenio: item.convenio,
      especialidade: item.especialidade,
      tipo_solicitacao: item.tipo_solicitacao,
      status_documentos: item.status_documentos,
      prioridade: item.prioridade,
      status: item.status,
      previsao_retorno: item.previsao_retorno,
      observacao_publica: item.observacao_publica,
      atualizado_em: item.atualizado_em,
      eventos: clonar(item.eventos || []),
    };
  }

  function calcularKpis() {
    const kpis = {
      total: solicitacoes.length,
      recebida: 0,
      conferencia: 0,
      agendada: 0,
      pendencia: 0,
      concluida: 0,
    };
    for (const s of solicitacoes) {
      if (s.status === "Recebida") kpis.recebida += 1;
      else if (s.status === "Conferência de documentos") kpis.conferencia += 1;
      else if (s.status === "Agendada") kpis.agendada += 1;
      else if (s.status === "Pendência de documentos") kpis.pendencia += 1;
      else if (s.status === "Concluída") kpis.concluida += 1;
    }
    return kpis;
  }

  function listarEspecialidades() {
    return Array.from(new Set(solicitacoes.map((s) => s.especialidade).filter(Boolean))).sort(
      (a, b) => a.localeCompare(b, "pt-BR")
    );
  }

  function proximoProtocolo() {
    let maior = 0;
    for (const item of solicitacoes) {
      const cod = String(item.protocolo || "").toUpperCase();
      if (cod.startsWith("CL-") && /^\d+$/.test(cod.slice(3))) {
        maior = Math.max(maior, Number(cod.slice(3)));
      }
    }
    return `CL-${String(maior + 1).padStart(3, "0")}`;
  }

  // Redireciona cliques em /api/exportar.xlsx (atualizado dinamicamente no app.js) para o .xlsx estático.
  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="/api/exportar.xlsx"]');
    if (!link) return;
    event.preventDefault();
    const a = document.createElement("a");
    a.href = "./fila_triagem_clinica.xlsx";
    a.download = "fila_triagem_clinica.xlsx";
    document.body.appendChild(a);
    a.click();
    a.remove();
  });

  const fetchOriginal = window.fetch.bind(window);

  window.fetch = async function (input, init) {
    const urlBruta = typeof input === "string" ? input : input.url;
    const url = new URL(urlBruta, window.location.origin);
    if (!url.pathname.startsWith("/api/")) {
      return fetchOriginal(input, init);
    }

    const metodo = ((init && init.method) || "GET").toUpperCase();
    const caminho = url.pathname;
    let body = {};
    if (init && typeof init.body === "string" && init.body.trim()) {
      try {
        body = JSON.parse(init.body);
      } catch {
        return jsonResponse({ detail: "JSON inválido na requisição." }, 400);
      }
    }

    if (metodo === "GET" && caminho === "/api/saude") {
      return jsonResponse({ status: "ok", servico: "painel_clinica_demo" });
    }

    if (metodo === "GET" && caminho.startsWith("/api/publico/protocolo/")) {
      const protocolo = decodeURIComponent(caminho.slice("/api/publico/protocolo/".length))
        .trim()
        .toUpperCase();
      const encontrado = solicitacoes.find((s) => String(s.protocolo).toUpperCase() === protocolo);
      if (!encontrado) {
        return jsonResponse(
          { detail: "Protocolo não encontrado. Confira o código informado (ex.: CL-001)." },
          404
        );
      }
      return jsonResponse(paraVisaoPublica(encontrado));
    }

    if (metodo === "GET" && caminho === "/api/solicitacoes") {
      const busca = (url.searchParams.get("busca") || "").trim().toLowerCase();
      const status = (url.searchParams.get("status") || "").trim();
      const especialidade = (url.searchParams.get("especialidade") || "").trim();

      const itens = solicitacoes.filter((s) => {
        if (status && s.status !== status) return false;
        if (especialidade && s.especialidade !== especialidade) return false;
        if (busca) {
          const campos = [s.protocolo, s.paciente_nome, s.especialidade, s.convenio];
          return campos.some((c) => String(c || "").toLowerCase().includes(busca));
        }
        return true;
      });

      return jsonResponse({
        kpis: calcularKpis(),
        especialidades: listarEspecialidades(),
        itens: clonar(itens),
      });
    }

    if (metodo === "POST" && caminho === "/api/solicitacoes") {
      const statusDocs = String(body.status_documentos || "Completos").trim();
      if (!STATUS_DOCUMENTOS.includes(statusDocs)) {
        return jsonResponse({ detail: "Selecione um status de documentos válido." }, 400);
      }
      const agora = agoraBr();
      const protocolo = proximoProtocolo();
      const statusInicial = statusDocs !== "Completos" ? "Pendência de documentos" : "Recebida";
      const descInicial =
        statusInicial === "Pendência de documentos"
          ? `Solicitação registrada com pendência (${statusDocs}).`
          : "Solicitação registrada pela recepção.";

      const nova = {
        id: solicitacoes.reduce((acc, s) => Math.max(acc, Number(s.id) || 0), 0) + 1,
        protocolo,
        paciente_nome: String(body.paciente_nome || "").trim(),
        contato_curto: String(body.contato_curto || "").trim(),
        convenio: String(body.convenio || "").trim(),
        especialidade: String(body.especialidade || "").trim(),
        tipo_solicitacao: String(body.tipo_solicitacao || "").trim(),
        status_documentos: statusDocs,
        prioridade: String(body.prioridade || "Normal").trim(),
        status: statusInicial,
        previsao_retorno: String(body.previsao_retorno || "").trim(),
        observacao_publica:
          String(body.observacao_publica || "").trim() || "Solicitação registrada na fila de triagem.",
        nota_interna: String(body.nota_interna || "").trim(),
        atualizado_em: agora,
        eventos: [
          {
            status: statusInicial,
            descricao: descInicial,
            criado_em: agora,
          },
        ],
      };
      solicitacoes.unshift(nova);
      return jsonResponse(clonar(nova), 201);
    }

    const matchAnonimizar = /^\/api\/solicitacoes\/([^/]+)\/anonimizar$/.exec(caminho);
    if (metodo === "POST" && matchAnonimizar) {
      const protocolo = decodeURIComponent(matchAnonimizar[1]).trim().toUpperCase();
      const alvo = solicitacoes.find((s) => String(s.protocolo).toUpperCase() === protocolo);
      if (!alvo) {
        return jsonResponse({ detail: "Solicitação não encontrada." }, 404);
      }
      const agora = agoraBr();
      alvo.paciente_nome = "Titular anonimizado";
      alvo.contato_curto = "";
      alvo.observacao_publica = "Registro anonimizado a pedido do titular (LGPD Art. 18).";
      alvo.nota_interna = "";
      alvo.atualizado_em = agora;
      alvo.eventos = (alvo.eventos || []).map((ev) => ({
        ...ev,
        descricao: "Evento anonimizado (LGPD Art. 18).",
      }));
      return jsonResponse(clonar(alvo));
    }

    const matchDetalhe = /^\/api\/solicitacoes\/([^/]+)$/.exec(caminho);
    if (matchDetalhe) {
      const protocolo = decodeURIComponent(matchDetalhe[1]).trim().toUpperCase();
      const alvo = solicitacoes.find((s) => String(s.protocolo).toUpperCase() === protocolo);
      if (!alvo) {
        return jsonResponse({ detail: "Solicitação não encontrada." }, 404);
      }

      if (metodo === "GET") {
        return jsonResponse(clonar(alvo));
      }

      if (metodo === "PATCH") {
        const status = String(body.status || "").trim();
        const statusDocs = String(body.status_documentos || "").trim();
        if (!STATUS_TRIAGEM.includes(status)) {
          return jsonResponse({ detail: "Selecione um status de triagem válido." }, 400);
        }
        if (!STATUS_DOCUMENTOS.includes(statusDocs)) {
          return jsonResponse({ detail: "Selecione um status de documentos válido." }, 400);
        }
        const agora = agoraBr();
        const obsPublica = String(body.observacao_publica || "").trim();
        alvo.status = status;
        alvo.status_documentos = statusDocs;
        alvo.previsao_retorno = String(body.previsao_retorno || "").trim();
        alvo.observacao_publica = obsPublica;
        alvo.nota_interna = String(body.nota_interna || "").trim();
        alvo.atualizado_em = agora;
        alvo.eventos.push({
          status,
          descricao: obsPublica || `Status atualizado para ${status} (${statusDocs}).`,
          criado_em: agora,
        });
        return jsonResponse(clonar(alvo));
      }
    }

    if (metodo === "POST" && caminho === "/api/demo/resetar") {
      solicitacoes = clonar(SEED_INICIAL);
      return jsonResponse({ mensagem: "Dados demonstrativos restaurados." });
    }

    return jsonResponse({ detail: "Endpoint não disponível no modo demonstrativo." }, 404);
  };
})();
