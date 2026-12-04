/*
 * Mock de API em memória para demonstração estática do Protótipo 1 (Portal de Entregas).
 * Arquivo gerado automaticamente por prototipos/gerar_demos_estaticas.py.
 */
(function () {
  const STATUS_VALIDOS = [
  "Coleta agendada",
  "Em trânsito",
  "Saiu para entrega",
  "Entregue",
  "Pendência na entrega"
];
  const SEED_INICIAL = [
  {
    "id": 8,
    "codigo": "TR-008",
    "cliente": "Embalagens Aurora",
    "destinatario": "Padaria Trigo Dourado",
    "origem": "Osasco/SP",
    "destino": "Jundiaí/SP",
    "previsao_entrega": "27/11/2026",
    "nota_fiscal": "NF-48293",
    "status": "Saiu para entrega",
    "atualizado_em": "27/11/2026 07:10",
    "eventos": [
      {
        "id": 22,
        "data_hora": "27/11/2026 07:10",
        "local": "Jundiaí/SP",
        "status": "Saiu para entrega",
        "descricao": "Em rota para entrega até 14h."
      },
      {
        "id": 21,
        "data_hora": "26/11/2026 14:20",
        "local": "Osasco/SP",
        "status": "Coleta agendada",
        "descricao": "Coleta efetuada no depósito."
      }
    ]
  },
  {
    "id": 7,
    "codigo": "TR-007",
    "cliente": "Ferragens Planalto",
    "destinatario": "Construtora Aliança",
    "origem": "Curitiba/PR",
    "destino": "Joinville/SC",
    "previsao_entrega": "26/11/2026",
    "nota_fiscal": "NF-48288",
    "status": "Entregue",
    "atualizado_em": "26/11/2026 13:15",
    "eventos": [
      {
        "id": 20,
        "data_hora": "26/11/2026 13:15",
        "local": "Joinville/SC",
        "status": "Entregue",
        "descricao": "Entrega concluída e canhoto digitalizado."
      },
      {
        "id": 19,
        "data_hora": "26/11/2026 09:30",
        "local": "Joinville/SC",
        "status": "Saiu para entrega",
        "descricao": "Em rota de entrega na obra."
      },
      {
        "id": 18,
        "data_hora": "25/11/2026 15:00",
        "local": "Curitiba/PR",
        "status": "Em trânsito",
        "descricao": "Transferência rodoviária iniciada."
      },
      {
        "id": 17,
        "data_hora": "25/11/2026 09:40",
        "local": "Curitiba/PR",
        "status": "Coleta agendada",
        "descricao": "Coleta realizada sem avarias."
      }
    ]
  },
  {
    "id": 6,
    "codigo": "TR-006",
    "cliente": "Distribuidora Atlântico",
    "destinatario": "Supermercado Esperança",
    "origem": "Santos/SP",
    "destino": "São José dos Campos/SP",
    "previsao_entrega": "27/11/2026",
    "nota_fiscal": "NF-48274",
    "status": "Em trânsito",
    "atualizado_em": "26/11/2026 20:15",
    "eventos": [
      {
        "id": 16,
        "data_hora": "26/11/2026 20:15",
        "local": "Guarulhos/SP",
        "status": "Em trânsito",
        "descricao": "Em transferência para o Vale do Paraíba."
      },
      {
        "id": 15,
        "data_hora": "26/11/2026 13:10",
        "local": "Santos/SP",
        "status": "Coleta agendada",
        "descricao": "Carga paletizada coletada."
      }
    ]
  },
  {
    "id": 5,
    "codigo": "TR-005",
    "cliente": "Suprimentos Boa Vista",
    "destinatario": "Clínica Vida Plena",
    "origem": "Campinas/SP",
    "destino": "Ribeirão Preto/SP",
    "previsao_entrega": "29/11/2026",
    "nota_fiscal": "NF-48269",
    "status": "Coleta agendada",
    "atualizado_em": "27/11/2026 08:00",
    "eventos": [
      {
        "id": 14,
        "data_hora": "27/11/2026 08:00",
        "local": "Campinas/SP",
        "status": "Coleta agendada",
        "descricao": "Janela de coleta agendada para hoje entre 13h e 16h."
      }
    ]
  },
  {
    "id": 4,
    "codigo": "TR-004",
    "cliente": "Comercial Estrela do Sul",
    "destinatario": "Papelaria Avenida",
    "origem": "São Paulo/SP",
    "destino": "Belo Horizonte/MG",
    "previsao_entrega": "27/11/2026",
    "nota_fiscal": "NF-48252",
    "status": "Pendência na entrega",
    "atualizado_em": "26/11/2026 17:05",
    "eventos": [
      {
        "id": 13,
        "data_hora": "26/11/2026 17:05",
        "local": "Belo Horizonte/MG",
        "status": "Pendência na entrega",
        "descricao": "Estabelecimento fechado na 1ª tentativa; nova entrega programada."
      },
      {
        "id": 12,
        "data_hora": "26/11/2026 15:20",
        "local": "Belo Horizonte/MG",
        "status": "Saiu para entrega",
        "descricao": "Tentativa de entrega iniciada."
      },
      {
        "id": 11,
        "data_hora": "26/11/2026 04:30",
        "local": "Pouso Alegre/MG",
        "status": "Em trânsito",
        "descricao": "Em rota para a unidade Belo Horizonte."
      },
      {
        "id": 10,
        "data_hora": "25/11/2026 11:00",
        "local": "São Paulo/SP",
        "status": "Coleta agendada",
        "descricao": "Remessa coletada no remetente."
      }
    ]
  },
  {
    "id": 3,
    "codigo": "TR-003",
    "cliente": "Auto Peças Vale Verde",
    "destinatario": "Oficina Central Sul",
    "origem": "São Bernardo do Campo/SP",
    "destino": "Sorocaba/SP",
    "previsao_entrega": "27/11/2026",
    "nota_fiscal": "NF-48241",
    "status": "Saiu para entrega",
    "atualizado_em": "27/11/2026 07:45",
    "eventos": [
      {
        "id": 9,
        "data_hora": "27/11/2026 07:45",
        "local": "Sorocaba/SP",
        "status": "Saiu para entrega",
        "descricao": "Veículo saiu para entrega em horário comercial."
      },
      {
        "id": 8,
        "data_hora": "26/11/2026 18:20",
        "local": "Jundiaí/SP",
        "status": "Em trânsito",
        "descricao": "Chegada à base intermediária."
      },
      {
        "id": 7,
        "data_hora": "26/11/2026 10:15",
        "local": "São Bernardo do Campo/SP",
        "status": "Coleta agendada",
        "descricao": "Volumes conferidos e etiquetados (4 caixas)."
      }
    ]
  },
  {
    "id": 2,
    "codigo": "TR-002",
    "cliente": "Metalúrgica Serra Azul",
    "destinatario": "Indústria Sol Nascente",
    "origem": "Guarulhos/SP",
    "destino": "Curitiba/PR",
    "previsao_entrega": "28/11/2026",
    "nota_fiscal": "NF-48235",
    "status": "Em trânsito",
    "atualizado_em": "26/11/2026 16:40",
    "eventos": [
      {
        "id": 6,
        "data_hora": "26/11/2026 16:40",
        "local": "Registro/SP",
        "status": "Em trânsito",
        "descricao": "Transferência em andamento pela rodovia BR-116."
      },
      {
        "id": 5,
        "data_hora": "26/11/2026 09:00",
        "local": "Guarulhos/SP",
        "status": "Coleta agendada",
        "descricao": "Coleta confirmada no galpão 2."
      }
    ]
  },
  {
    "id": 1,
    "codigo": "TR-001",
    "cliente": "Distribuidora Horizonte",
    "destinatario": "Mercado Bom Preço",
    "origem": "São Paulo/SP",
    "destino": "Campinas/SP",
    "previsao_entrega": "27/11/2026",
    "nota_fiscal": "NF-48210",
    "status": "Entregue",
    "atualizado_em": "26/11/2026 11:42",
    "eventos": [
      {
        "id": 4,
        "data_hora": "26/11/2026 11:42",
        "local": "Campinas/SP",
        "status": "Entregue",
        "descricao": "Recebido por Carlos M. com assinatura confirmada."
      },
      {
        "id": 3,
        "data_hora": "26/11/2026 08:05",
        "local": "Campinas/SP",
        "status": "Saiu para entrega",
        "descricao": "Motorista em rota final para o destinatário."
      },
      {
        "id": 2,
        "data_hora": "25/11/2026 14:10",
        "local": "São Paulo/SP",
        "status": "Em trânsito",
        "descricao": "Carga embarcada na rota interior SP."
      },
      {
        "id": 1,
        "data_hora": "25/11/2026 08:30",
        "local": "São Paulo/SP",
        "status": "Coleta agendada",
        "descricao": "Pedido registrado para coleta no centro de distribuição."
      }
    ]
  }
];

  let remessas = clonar(SEED_INICIAL);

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

  function proximoCodigo() {
    let maior = 0;
    for (const item of remessas) {
      const cod = String(item.codigo || "").toUpperCase();
      if (cod.startsWith("TR-") && /^\d+$/.test(cod.slice(3))) {
        maior = Math.max(maior, Number(cod.slice(3)));
      }
    }
    return `TR-${String(maior + 1).padStart(3, "0")}`;
  }

  function montarListagem(statusFiltro, buscaFiltro) {
    const contadores = {};
    for (const st of STATUS_VALIDOS) contadores[st] = 0;
    for (const r of remessas) {
      if (contadores[r.status] !== undefined) contadores[r.status] += 1;
    }

    const termo = (buscaFiltro || "").trim().toLowerCase();
    const filtrados = remessas.filter((r) => {
      if (statusFiltro && statusFiltro !== "Todos" && r.status !== statusFiltro) {
        return false;
      }
      if (termo) {
        const campos = [r.codigo, r.cliente, r.destinatario, r.destino, r.nota_fiscal || ""];
        return campos.some((c) => String(c || "").toLowerCase().includes(termo));
      }
      return true;
    });

    return {
      total_geral: remessas.length,
      contadores,
      itens: clonar(filtrados),
    };
  }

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
      return jsonResponse({ status: "ok", demo: true, status_validos: STATUS_VALIDOS });
    }

    if (metodo === "GET" && caminho.startsWith("/api/rastreio/")) {
      const codigo = decodeURIComponent(caminho.slice("/api/rastreio/".length)).trim().toUpperCase();
      const encontrada = remessas.find((r) => String(r.codigo).toUpperCase() === codigo);
      if (!encontrada) {
        return jsonResponse(
          { detail: `Nenhuma remessa encontrada para o código '${codigo}'.` },
          404
        );
      }
      return jsonResponse(clonar(encontrada));
    }

    if (metodo === "GET" && caminho === "/api/entregas") {
      const statusFiltro = url.searchParams.get("status") || "";
      const buscaFiltro = url.searchParams.get("busca") || "";
      return jsonResponse(montarListagem(statusFiltro, buscaFiltro));
    }

    if (metodo === "POST" && caminho === "/api/entregas") {
      const codigo = String(body.codigo || "").trim().toUpperCase() || proximoCodigo();
      if (remessas.some((r) => String(r.codigo).toUpperCase() === codigo)) {
        return jsonResponse(
          { detail: `Já existe uma remessa com o código '${codigo}'.` },
          409
        );
      }
      const status = String(body.status || "Coleta agendada").trim();
      if (!STATUS_VALIDOS.includes(status)) {
        return jsonResponse({ detail: `Status inválido: ${status}` }, 400);
      }

      const agora = agoraBr();
      const origem = String(body.origem || "").trim();
      const nova = {
        id: remessas.reduce((acc, r) => Math.max(acc, Number(r.id) || 0), 0) + 1,
        codigo,
        cliente: String(body.cliente || "").trim(),
        destinatario: String(body.destinatario || "").trim(),
        origem,
        destino: String(body.destino || "").trim(),
        previsao_entrega: String(body.previsao_entrega || "").trim(),
        nota_fiscal: String(body.nota_fiscal || "").trim(),
        status,
        atualizado_em: agora,
        eventos: [
          {
            id: Date.now(),
            data_hora: agora,
            local: origem,
            status,
            descricao: String(body.observacao || "").trim() || "Remessa registrada no portal.",
          },
        ],
      };
      remessas.unshift(nova);
      return jsonResponse(clonar(nova), 201);
    }

    const matchOcorrencia = /^\/api\/entregas\/([^/]+)\/ocorrencias$/.exec(caminho);
    if (metodo === "POST" && matchOcorrencia) {
      const codigo = decodeURIComponent(matchOcorrencia[1]).trim().toUpperCase();
      const alvo = remessas.find((r) => String(r.codigo).toUpperCase() === codigo);
      if (!alvo) {
        return jsonResponse({ detail: `Remessa '${codigo}' não encontrada.` }, 404);
      }
      const status = String(body.status || "").trim();
      if (!STATUS_VALIDOS.includes(status)) {
        return jsonResponse({ detail: `Status inválido: ${status}` }, 400);
      }
      const agora = agoraBr();
      alvo.status = status;
      alvo.atualizado_em = agora;
      alvo.eventos.unshift({
        id: Date.now(),
        data_hora: agora,
        local: String(body.local || "").trim(),
        status,
        descricao: String(body.descricao || "").trim(),
      });
      return jsonResponse(clonar(alvo));
    }

    if (metodo === "POST" && caminho === "/api/resetar-demo") {
      remessas = clonar(SEED_INICIAL);
      return jsonResponse({
        mensagem: "Dados fictícios restaurados.",
        total: remessas.length,
      });
    }

    return jsonResponse({ detail: "Endpoint não disponível no modo demonstrativo." }, 404);
  };
})();
