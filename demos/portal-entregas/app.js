(function () {
  const ETAPAS_PADRAO = [
    "Coleta agendada",
    "Em trânsito",
    "Saiu para entrega",
    "Entregue",
  ];

  const CLASSE_STATUS = {
    "Coleta agendada": "st-neutro",
    "Em trânsito": "st-info",
    "Saiu para entrega": "st-aviso",
    "Entregue": "st-sucesso",
    "Pendência na entrega": "st-erro",
  };

  const SVG_CHECK =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
  const SVG_ALERTA =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="7" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>';

  let statusSelecionado = "Todos";
  let timerBusca = null;

  PortalBase.inicializarTema({ chaveStorage: "portal_tema" });
  PortalBase.aprimorarSelects();

  // Navegação na sidebar
  const abaCliente = document.getElementById("aba-cliente");
  const abaEquipe = document.getElementById("aba-equipe");
  const visaoCliente = document.getElementById("visao-cliente");
  const visaoEquipe = document.getElementById("visao-equipe");

  function abrirAba(qual) {
    const ehCliente = qual === "cliente";
    abaCliente.classList.toggle("ativa", ehCliente);
    abaEquipe.classList.toggle("ativa", !ehCliente);
    abaCliente.setAttribute("aria-selected", String(ehCliente));
    abaEquipe.setAttribute("aria-selected", String(!ehCliente));
    visaoCliente.classList.toggle("ativa", ehCliente);
    visaoEquipe.classList.toggle("ativa", !ehCliente);
    if (!ehCliente) {
      carregarPainelEquipe();
    }
  }

  abaCliente.addEventListener("click", () => abrirAba("cliente"));
  abaEquipe.addEventListener("click", () => abrirAba("equipe"));

  function classeStatus(status) {
    return CLASSE_STATUS[status] || "st-neutro";
  }

  function escaparHtml(texto) {
    const div = document.createElement("div");
    div.textContent = texto || "";
    return div.innerHTML;
  }

  // Rastreamento público
  const formRastreio = document.getElementById("form-rastreio");
  const inputCodigo = document.getElementById("input-codigo");
  const erroBox = document.getElementById("rastreio-erro");
  const resultadoBox = document.getElementById("rastreio-resultado");

  async function buscarRastreio(codigo) {
    const limpo = (codigo || "").trim().toUpperCase();
    if (!limpo) return;
    inputCodigo.value = limpo;
    erroBox.classList.add("oculto");

    try {
      const resp = await fetch(`/api/rastreio/${encodeURIComponent(limpo)}`);
      const dados = await resp.json();
      if (!resp.ok) {
        resultadoBox.classList.add("oculto");
        erroBox.textContent = dados.detail || "Remessa não encontrada.";
        erroBox.classList.remove("oculto");
        return;
      }
      renderizarRastreio(dados);
    } catch {
      erroBox.textContent = "Não foi possível consultar o servidor agora.";
      erroBox.classList.remove("oculto");
    }
  }

  function renderizarRastreio(remessa) {
    document.getElementById("res-codigo").textContent = remessa.codigo;
    document.getElementById("res-atualizado").textContent = `Atualizado em ${remessa.atualizado_em}`;

    const badge = document.getElementById("res-badge");
    badge.className = `status-tag ${classeStatus(remessa.status)}`;
    document.getElementById("res-badge-texto").textContent = remessa.status;

    document.getElementById("res-cliente").textContent = remessa.cliente;
    document.getElementById("res-destinatario").textContent = remessa.destinatario;
    document.getElementById("res-origem").textContent = remessa.origem;
    document.getElementById("res-destino").textContent = remessa.destino;
    document.getElementById("res-previsao").textContent = remessa.previsao_entrega;
    document.getElementById("res-nf").textContent = remessa.nota_fiscal || "-";

    const barra = document.getElementById("barra-progresso");
    const indiceAtual = ETAPAS_PADRAO.indexOf(remessa.status);
    const temPendencia = remessa.status === "Pendência na entrega";

    barra.innerHTML = ETAPAS_PADRAO.map((etapa, idx) => {
      let cls = "stepper-etapa";
      let conteudoNo = String(idx + 1);
      let rotulo = etapa;

      if (temPendencia) {
        if (idx < 3) {
          cls += " concluida";
          conteudoNo = SVG_CHECK;
        } else {
          cls += " erro";
          conteudoNo = SVG_ALERTA;
          rotulo = "Pendência";
        }
      } else if (indiceAtual === 3) {
        cls += " concluida";
        conteudoNo = SVG_CHECK;
      } else if (idx < indiceAtual) {
        cls += " concluida";
        conteudoNo = SVG_CHECK;
      } else if (idx === indiceAtual) {
        cls += " atual";
      }

      return `
        <div class="${cls}">
          <span class="stepper-no">${conteudoNo}</span>
          <span class="stepper-rotulo">${rotulo}</span>
        </div>`;
    }).join("");

    const alertaPendencia = document.getElementById("alerta-pendencia");
    const ultimoEvento = (remessa.eventos || [])[0];
    if (temPendencia && ultimoEvento) {
      document.getElementById("alerta-pendencia-texto").textContent = ultimoEvento.descricao;
      alertaPendencia.classList.remove("oculto");
    } else {
      alertaPendencia.classList.add("oculto");
    }

    const timeline = document.getElementById("res-timeline");
    timeline.innerHTML = (remessa.eventos || [])
      .map(
        (ev) => `
        <li>
          <div class="timeline-meta">${escaparHtml(ev.data_hora)} | ${escaparHtml(ev.local)}</div>
          <div class="timeline-status">${escaparHtml(ev.status)}</div>
          <div class="timeline-desc">${escaparHtml(ev.descricao)}</div>
        </li>`
      )
      .join("");

    resultadoBox.classList.remove("oculto");
  }

  formRastreio.addEventListener("submit", (e) => {
    e.preventDefault();
    buscarRastreio(inputCodigo.value);
  });

  document.querySelectorAll(".chip-codigo").forEach((chip) => {
    chip.addEventListener("click", () => buscarRastreio(chip.dataset.codigo));
  });

  // Painel da equipe
  const filtroBusca = document.getElementById("filtro-busca");
  const filtroStatus = document.getElementById("filtro-status");

  async function carregarPainelEquipe() {
    const params = new URLSearchParams();
    if (statusSelecionado && statusSelecionado !== "Todos") {
      params.set("status", statusSelecionado);
    }
    if (filtroBusca.value.trim()) {
      params.set("busca", filtroBusca.value.trim());
    }

    const resp = await fetch(`/api/entregas?${params.toString()}`);
    const dados = await resp.json();
    renderizarKpis(dados);
    renderizarTabela(dados.itens || []);
  }

  function renderizarKpis(dados) {
    const c = dados.contadores || {};
    const cards = [
      { label: "Total de remessas", valor: dados.total_geral || 0, filtro: "Todos" },
      { label: "Em trânsito", valor: c["Em trânsito"] || 0, filtro: "Em trânsito" },
      { label: "Saiu para entrega", valor: c["Saiu para entrega"] || 0, filtro: "Saiu para entrega" },
      { label: "Entregues", valor: c["Entregue"] || 0, filtro: "Entregue" },
      { label: "Pendências", valor: c["Pendência na entrega"] || 0, filtro: "Pendência na entrega" },
    ];
    const container = document.getElementById("kpis");
    container.innerHTML = cards
      .map(
        (k) => `
        <button type="button" class="kpi-celula ${statusSelecionado === k.filtro ? "ativo" : ""}" data-filtro="${k.filtro}">
          <span class="kpi-label">${k.label}</span>
          <span class="kpi-valor">${k.valor}</span>
        </button>`
      )
      .join("");

    container.querySelectorAll(".kpi-celula").forEach((btn) => {
      btn.addEventListener("click", () => {
        statusSelecionado = btn.dataset.filtro;
        filtroStatus.value = statusSelecionado;
        PortalBase.sincronizarSelect(filtroStatus);
        carregarPainelEquipe();
      });
    });
  }

  function renderizarTabela(itens) {
    const tbody = document.getElementById("tabela-entregas");
    if (!itens.length) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:28px;color:var(--texto-sec)">Nenhuma remessa encontrada para os filtros aplicados.</td></tr>`;
      return;
    }

    tbody.innerHTML = itens
      .map(
        (item) => `
        <tr>
          <td class="celula-nowrap">
            <strong class="tabular">${escaparHtml(item.codigo)}</strong>
            <span class="texto-sec tabular">${escaparHtml(item.nota_fiscal || "-")}</span>
          </td>
          <td>
            <span class="status-tag ${classeStatus(item.status)}">
              <span class="status-ponto"></span>
              <span>${escaparHtml(item.status)}</span>
            </span>
          </td>
          <td>
            <strong>${escaparHtml(item.cliente)}</strong>
            <span class="texto-sec">Para: ${escaparHtml(item.destinatario)}</span>
          </td>
          <td>
            ${escaparHtml(item.origem)}
            <span class="texto-sec">Para ${escaparHtml(item.destino)}</span>
          </td>
          <td class="celula-nowrap">
            <span class="tabular">${escaparHtml(item.previsao_entrega)}</span>
            <span class="texto-sec tabular">Atual. ${escaparHtml(item.atualizado_em)}</span>
          </td>
          <td>
            <div class="acoes-celula">
              <button type="button" class="btn-link btn-ver" data-codigo="${escaparHtml(item.codigo)}">Rastrear</button>
              <button type="button" class="btn-link btn-link-destaque btn-atualizar" data-codigo="${escaparHtml(item.codigo)}" data-status="${escaparHtml(item.status)}" data-destino="${escaparHtml(item.destino)}">Atualizar</button>
            </div>
          </td>
        </tr>`
      )
      .join("");

    tbody.querySelectorAll(".btn-ver").forEach((btn) => {
      btn.addEventListener("click", () => {
        abrirAba("cliente");
        buscarRastreio(btn.dataset.codigo);
      });
    });

    tbody.querySelectorAll(".btn-atualizar").forEach((btn) => {
      btn.addEventListener("click", () => {
        abrirModalOcorrencia(btn.dataset.codigo, btn.dataset.status, btn.dataset.destino);
      });
    });
  }

  filtroStatus.addEventListener("change", () => {
    statusSelecionado = filtroStatus.value;
    carregarPainelEquipe();
  });

  filtroBusca.addEventListener("input", () => {
    clearTimeout(timerBusca);
    timerBusca = setTimeout(carregarPainelEquipe, 220);
  });

  // Modais
  const modalNova = document.getElementById("modal-nova");
  const formNova = document.getElementById("form-nova");
  const selectNovaStatus = document.getElementById("nova-status");
  const modalOcorrencia = document.getElementById("modal-ocorrencia");
  const formOcorrencia = document.getElementById("form-ocorrencia");
  const selectOcStatus = document.getElementById("oc-status");

  function temLetra(texto) {
    return /[A-Za-zÀ-ÿ]/.test(texto || "");
  }

  function dataBrValida(texto) {
    const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec((texto || "").trim());
    if (!match) return false;
    const dia = Number(match[1]);
    const mes = Number(match[2]);
    const ano = Number(match[3]);
    const dt = new Date(ano, mes - 1, dia);
    return dt.getFullYear() === ano && dt.getMonth() === mes - 1 && dt.getDate() === dia;
  }

  function validarNovaEntrega(payload) {
    const erros = {};
    if ((payload.cliente || "").trim().length < 2 || !temLetra(payload.cliente)) {
      erros.cliente = "Informe um remetente válido (ex.: Distribuidora Central).";
    }
    if ((payload.destinatario || "").trim().length < 2 || !temLetra(payload.destinatario)) {
      erros.destinatario = "Informe um destinatário válido (ex.: Comercial Paulista).";
    }
    if ((payload.origem || "").trim().length < 2 || !temLetra(payload.origem)) {
      erros.origem = "Informe cidade/UF de origem (ex.: São Paulo/SP).";
    }
    if ((payload.destino || "").trim().length < 2 || !temLetra(payload.destino)) {
      erros.destino = "Informe cidade/UF de destino (ex.: Campinas/SP).";
    }
    if (!dataBrValida(payload.previsao_entrega)) {
      erros.previsao_entrega = "Informe uma data válida no formato DD/MM/AAAA (ex.: 30/11/2026).";
    }
    const cod = (payload.codigo || "").trim();
    if (cod && (cod.length < 3 || /\s/.test(cod))) {
      erros.codigo = "Use pelo menos 3 caracteres sem espaços (ex.: TR-010).";
    }
    return erros;
  }

  function validarOcorrencia(payload) {
    const erros = {};
    if ((payload.local || "").trim().length < 2 || !temLetra(payload.local)) {
      erros.local = "Informe cidade ou unidade válida (ex.: Campinas/SP).";
    }
    if ((payload.descricao || "").trim().length < 5) {
      erros.descricao = "Descreva a ocorrência com pelo menos 5 caracteres.";
    }
    return erros;
  }

  function abrirModalNova() {
    formNova.reset();
    PortalBase.limparErrosFormulario(formNova);
    PortalBase.sincronizarSelect(selectNovaStatus);
    modalNova.showModal();
  }

  document.getElementById("btn-nova-entrega").addEventListener("click", abrirModalNova);
  document.getElementById("atalho-nova").addEventListener("click", abrirModalNova);

  document.querySelectorAll("[data-fechar]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById(btn.dataset.fechar).close();
    });
  });

  function abrirModalOcorrencia(codigo, statusAtual, destino) {
    PortalBase.limparErrosFormulario(formOcorrencia);
    document.getElementById("oc-codigo-titulo").textContent = codigo;
    document.getElementById("oc-codigo").value = codigo;
    selectOcStatus.value = statusAtual;
    PortalBase.sincronizarSelect(selectOcStatus);
    document.getElementById("oc-local").value = destino;
    document.getElementById("oc-descricao").value = "";
    modalOcorrencia.showModal();
  }

  formNova.addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = Object.fromEntries(new FormData(formNova).entries());
    const errosLocais = validarNovaEntrega(payload);
    if (Object.keys(errosLocais).length) {
      PortalBase.exibirErrosFormulario(
        formNova,
        errosLocais,
        "Corrija os campos destacados antes de salvar."
      );
      return;
    }

    const resp = await fetch("/api/entregas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const dados = await resp.json();
    if (!resp.ok) {
      const { mensagem, campos } = PortalBase.extrairErrosApi(dados, "Não foi possível salvar a remessa.");
      if (resp.status === 409 && !campos.codigo) {
        campos.codigo = mensagem;
      }
      PortalBase.exibirErrosFormulario(formNova, campos, mensagem);
      return;
    }
    PortalBase.limparErrosFormulario(formNova);
    modalNova.close();
    PortalBase.mostrarToast(`Remessa ${dados.codigo} cadastrada.`);
    abrirAba("equipe");
  });

  formOcorrencia.addEventListener("submit", async (e) => {
    e.preventDefault();
    const codigo = document.getElementById("oc-codigo").value;
    const payload = {
      status: selectOcStatus.value,
      local: document.getElementById("oc-local").value,
      descricao: document.getElementById("oc-descricao").value,
    };
    const errosLocais = validarOcorrencia(payload);
    if (Object.keys(errosLocais).length) {
      PortalBase.exibirErrosFormulario(
        formOcorrencia,
        errosLocais,
        "Corrija os campos destacados antes de registrar."
      );
      return;
    }

    const resp = await fetch(`/api/entregas/${encodeURIComponent(codigo)}/ocorrencias`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const dados = await resp.json();
    if (!resp.ok) {
      const { mensagem, campos } = PortalBase.extrairErrosApi(dados, "Erro ao registrar ocorrência.");
      PortalBase.exibirErrosFormulario(formOcorrencia, campos, mensagem);
      return;
    }
    PortalBase.limparErrosFormulario(formOcorrencia);
    modalOcorrencia.close();
    PortalBase.mostrarToast(`Status de ${codigo} atualizado para "${dados.status}".`);
    carregarPainelEquipe();
  });

  document.getElementById("btn-resetar").addEventListener("click", async () => {
    const resp = await fetch("/api/resetar-demo", { method: "POST" });
    if (resp.ok) {
      PortalBase.mostrarToast("Dados fictícios restaurados.");
      statusSelecionado = "Todos";
      filtroStatus.value = "Todos";
      PortalBase.sincronizarSelect(filtroStatus);
      filtroBusca.value = "";
      carregarPainelEquipe();
    }
  });

  // Abre já exibindo TR-003 como exemplo pronto
  buscarRastreio("TR-003");
})();
