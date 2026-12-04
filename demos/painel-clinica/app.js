/*
 * Lógica do Protótipo 2: Painel de Solicitações e Triagem (Clínica Vida Plena).
 * Utiliza window.PortalBase (/base/componentes_base.js) para tema, selects e erros inline.
 */

(function () {
  const ETAPAS_STEPPER = [
    "Recebida",
    "Conferência de documentos",
    "Agendada",
    "Concluída",
  ];

  const ROTULOS_STEPPER = [
    "Recebida",
    "Conferência",
    "Agendada",
    "Concluída",
  ];

  const SVG_CHECK =
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>';

  const estado = {
    statusAtivo: "",
    itensCache: [],
  };

  function escaparHtml(texto) {
    return String(texto ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function classeStatus(status) {
    switch (status) {
      case "Concluída":
        return "st-sucesso";
      case "Agendada":
        return "st-info";
      case "Conferência de documentos":
        return "st-aviso";
      case "Pendência de documentos":
        return "st-erro";
      default:
        return "st-neutro";
    }
  }

  function rotuloStatusTabela(status) {
    if (status === "Conferência de documentos") return "Em conferência";
    if (status === "Pendência de documentos") return "Pendência docs";
    return status;
  }

  function validarDataBr(texto) {
    const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(texto.trim());
    if (!m) return false;
    const dia = Number(m[1]);
    const mes = Number(m[2]);
    const ano = Number(m[3]);
    const data = new Date(ano, mes - 1, dia);
    return data.getFullYear() === ano && data.getMonth() === mes - 1 && data.getDate() === dia;
  }

  function temLetrasMinimas(texto) {
    const letras = (texto || "").match(/[A-Za-zÀ-ÖØ-öø-ÿ]/g);
    return Boolean(letras && letras.length >= 2);
  }

  function alternarVisao(destino) {
    const paciente = destino === "paciente";
    document.getElementById("visao-paciente").classList.toggle("ativa", paciente);
    document.getElementById("visao-recepcao").classList.toggle("ativa", !paciente);

    const abaPac = document.getElementById("aba-paciente");
    const abaRec = document.getElementById("aba-recepcao");
    abaPac.classList.toggle("ativa", paciente);
    abaRec.classList.toggle("ativa", !paciente);
    abaPac.setAttribute("aria-selected", String(paciente));
    abaRec.setAttribute("aria-selected", String(!paciente));

    if (!paciente) {
      carregarFila();
    }
  }

  function renderizarStepper(statusAtual) {
    const container = document.getElementById("barra-progresso");
    const pendencia = statusAtual === "Pendência de documentos";
    const indiceAtual = pendencia ? 1 : ETAPAS_STEPPER.indexOf(statusAtual);

    container.innerHTML = ETAPAS_STEPPER.map((etapa, idx) => {
      let classe = "stepper-etapa";
      let conteudoNo = String(idx + 1);
      if (pendencia && idx === 1) {
        classe += " erro";
        conteudoNo = "!";
      } else if (idx < indiceAtual) {
        classe += " concluida";
        conteudoNo = SVG_CHECK;
      } else if (idx === indiceAtual) {
        classe += " atual";
      }
      return `
        <div class="${classe}">
          <div class="stepper-no tabular">${conteudoNo}</div>
          <div class="stepper-rotulo">${escaparHtml(ROTULOS_STEPPER[idx])}</div>
        </div>
      `;
    }).join("");
  }

  function renderizarConsulta(dados) {
    document.getElementById("consulta-erro").classList.add("oculto");
    document.getElementById("consulta-resultado").classList.remove("oculto");

    document.getElementById("res-protocolo").textContent = dados.protocolo;
    document.getElementById("res-atualizado").textContent = `Atualizado em ${dados.atualizado_em}`;

    const badge = document.getElementById("res-badge");
    badge.className = `status-tag ${classeStatus(dados.status)}`;
    document.getElementById("res-badge-texto").textContent = dados.status;

    renderizarStepper(dados.status);

    const alerta = document.getElementById("alerta-pendencia");
    const alertaTexto = document.getElementById("alerta-pendencia-texto");
    if (dados.status === "Pendência de documentos" || dados.status_documentos !== "Completos") {
      alerta.classList.remove("oculto");
      alertaTexto.textContent = `Pendência identificada (${dados.status_documentos}): ${dados.observacao_publica || "entre em contato com a recepção para regularizar."}`;
    } else {
      alerta.classList.add("oculto");
    }

    document.getElementById("res-paciente").textContent = dados.paciente_mascarado;
    document.getElementById("res-especialidade").textContent = dados.especialidade;
    document.getElementById("res-tipo").textContent = dados.tipo_solicitacao;
    document.getElementById("res-convenio").textContent = dados.convenio;
    document.getElementById("res-documentos").textContent = dados.status_documentos;
    document.getElementById("res-previsao").textContent = dados.previsao_retorno;
    document.getElementById("res-observacao").textContent = dados.observacao_publica || "Sem orientações adicionais no momento.";

    const timeline = document.getElementById("res-timeline");
    const eventos = Array.isArray(dados.eventos) ? [...dados.eventos].reverse() : [];
    timeline.innerHTML = eventos
      .map(
        (ev, idx) => `
          <li class="timeline-item ${idx === 0 ? "recente" : ""}">
            <div class="timeline-titulo">${escaparHtml(ev.status)}</div>
            <div class="timeline-desc">${escaparHtml(ev.descricao)}</div>
            <div class="timeline-meta tabular">${escaparHtml(ev.criado_em)}</div>
          </li>
        `
      )
      .join("");
  }

  async function consultarProtocolo(codigo) {
    const limpo = (codigo || "").trim().toUpperCase();
    if (!limpo) return;
    document.getElementById("input-protocolo").value = limpo;

    try {
      const resp = await fetch(`/api/publico/protocolo/${encodeURIComponent(limpo)}`);
      const dados = await resp.json();
      if (!resp.ok) {
        document.getElementById("consulta-resultado").classList.add("oculto");
        const boxErro = document.getElementById("consulta-erro");
        boxErro.textContent = dados.detail || "Protocolo não encontrado.";
        boxErro.classList.remove("oculto");
        return;
      }
      renderizarConsulta(dados);
    } catch {
      PortalBase.mostrarToast("Não foi possível consultar o protocolo agora.");
    }
  }

  function renderizarKpis(kpis) {
    const cards = [
      { chave: "", rotulo: "Total na fila", valor: kpis.total },
      { chave: "Conferência de documentos", rotulo: "Em conferência", valor: kpis.conferencia },
      { chave: "Pendência de documentos", rotulo: "Pendência docs", valor: kpis.pendencia },
      { chave: "Agendada", rotulo: "Agendadas", valor: kpis.agendada },
      { chave: "Concluída", rotulo: "Concluídas", valor: kpis.concluida },
    ];
    const el = document.getElementById("kpis");
    el.innerHTML = cards
      .map(
        (c) => `
          <button type="button" class="kpi-celula ${estado.statusAtivo === c.chave ? "ativo" : ""}" data-status="${escaparHtml(c.chave)}">
            <span class="kpi-label">${escaparHtml(c.rotulo)}</span>
            <span class="kpi-valor tabular">${Number(c.valor) || 0}</span>
          </button>
        `
      )
      .join("");

    el.querySelectorAll(".kpi-celula").forEach((btn) => {
      btn.addEventListener("click", () => {
        const novoStatus = btn.dataset.status || "";
        estado.statusAtivo = novoStatus;
        const selectStatus = document.getElementById("filtro-status");
        selectStatus.value = novoStatus;
        PortalBase.sincronizarSelect(selectStatus);
        carregarFila();
      });
    });
  }

  function sincronizarEspecialidades(especialidades) {
    if (!Array.isArray(especialidades)) return;
    const select = document.getElementById("filtro-especialidade");
    const valorAtual = select.value;
    const unicas = Array.from(new Set(especialidades)).sort((a, b) => a.localeCompare(b, "pt-BR"));
    select.innerHTML =
      '<option value="">Todas as especialidades</option>' +
      unicas
        .map((esp) => `<option value="${escaparHtml(esp)}">${escaparHtml(esp)}</option>`)
        .join("");
    if (valorAtual && unicas.includes(valorAtual)) {
      select.value = valorAtual;
    }
    PortalBase.sincronizarSelect(select);
  }

  function atualizarLinkExportacao(busca, status, especialidade) {
    const params = new URLSearchParams();
    if (busca) params.set("busca", busca);
    if (status) params.set("status", status);
    if (especialidade) params.set("especialidade", especialidade);
    const qs = params.toString();
    document.getElementById("link-exportar").href = qs
      ? `/api/exportar.xlsx?${qs}`
      : "/api/exportar.xlsx";
  }

  function renderizarTabela(itens) {
    const tbody = document.getElementById("tabela-solicitacoes");
    if (!itens.length) {
      tbody.innerHTML =
        '<tr><td colspan="6" class="tabela-vazia">Nenhuma solicitação encontrada para os filtros aplicados.</td></tr>';
      return;
    }

    tbody.innerHTML = itens
      .map((item) => {
        const docPendente = item.status_documentos !== "Completos";
        return `
          <tr>
            <td class="celula-nowrap">
              <div class="celula-principal tabular">${escaparHtml(item.protocolo)}</div>
              <div class="celula-sub tabular">Retorno: ${escaparHtml(item.previsao_retorno)}</div>
            </td>
            <td>
              <div class="celula-principal">${escaparHtml(item.paciente_nome)}</div>
              <div class="celula-sub">${escaparHtml(item.convenio)}</div>
            </td>
            <td>
              <div class="celula-principal">${escaparHtml(item.especialidade)}</div>
              <div class="celula-sub">${escaparHtml(item.tipo_solicitacao)}</div>
            </td>
            <td class="celula-nowrap">
              <span class="${docPendente ? "doc-pendente" : ""}">${escaparHtml(item.status_documentos)}</span>
            </td>
            <td class="celula-nowrap">
              <span class="status-tag ${classeStatus(item.status)}" title="${escaparHtml(item.status)}">
                <span class="status-ponto"></span>
                <span>${escaparHtml(rotuloStatusTabela(item.status))}</span>
              </span>
            </td>
            <td class="celula-nowrap">
              <div class="acoes-celula">
                <button type="button" class="btn-link" data-editar="${escaparHtml(item.protocolo)}">Atualizar</button>
                <button type="button" class="btn-link" data-ver="${escaparHtml(item.protocolo)}">Ver</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");

    tbody.querySelectorAll("[data-editar]").forEach((btn) => {
      btn.addEventListener("click", () => abrirModalTriagem(btn.dataset.editar));
    });
    tbody.querySelectorAll("[data-ver]").forEach((btn) => {
      btn.addEventListener("click", () => {
        alternarVisao("paciente");
        consultarProtocolo(btn.dataset.ver);
      });
    });
  }

  async function carregarFila() {
    const busca = document.getElementById("filtro-busca").value.trim();
    const status = document.getElementById("filtro-status").value;
    const especialidade = document.getElementById("filtro-especialidade").value;
    estado.statusAtivo = status;
    atualizarLinkExportacao(busca, status, especialidade);

    const params = new URLSearchParams();
    if (busca) params.set("busca", busca);
    if (status) params.set("status", status);
    if (especialidade) params.set("especialidade", especialidade);

    try {
      const resp = await fetch(`/api/solicitacoes?${params.toString()}`);
      const dados = await resp.json();
      if (!resp.ok) {
        PortalBase.mostrarToast(PortalBase.extrairErrosApi(dados, "Erro ao filtrar a fila.").mensagem);
        return;
      }
      estado.itensCache = dados.itens || [];
      renderizarKpis(dados.kpis);
      sincronizarEspecialidades(dados.especialidades);
      renderizarTabela(estado.itensCache);
    } catch {
      PortalBase.mostrarToast("Erro ao carregar a fila de triagem.");
    }
  }

  function abrirModalNova() {
    const form = document.getElementById("form-nova");
    form.reset();
    PortalBase.limparErrosFormulario(form);
    PortalBase.sincronizarSelect(document.getElementById("nova-docs"));
    PortalBase.sincronizarSelect(document.getElementById("nova-prioridade"));
    document.getElementById("modal-nova").showModal();
  }

  function abrirModalTriagem(protocolo) {
    const item = estado.itensCache.find((i) => i.protocolo === protocolo);
    if (!item) return;

    const form = document.getElementById("form-triagem");
    PortalBase.limparErrosFormulario(form);

    document.getElementById("tr-protocolo-titulo").textContent = item.protocolo;
    document.getElementById("tr-protocolo").value = item.protocolo;
    document.getElementById("tr-status").value = item.status;
    document.getElementById("tr-docs").value = item.status_documentos;
    document.getElementById("tr-previsao").value = item.previsao_retorno;
    document.getElementById("tr-obs-publica").value = item.observacao_publica || "";
    document.getElementById("tr-nota-interna").value = item.nota_interna || "";

    PortalBase.sincronizarSelect(document.getElementById("tr-status"));
    PortalBase.sincronizarSelect(document.getElementById("tr-docs"));
    document.getElementById("modal-triagem").showModal();
  }

  async function salvarNovaSolicitacao(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fd = new FormData(form);
    const payload = {
      paciente_nome: String(fd.get("paciente_nome") || "").trim(),
      contato_curto: String(fd.get("contato_curto") || "").trim(),
      convenio: String(fd.get("convenio") || "").trim(),
      especialidade: String(fd.get("especialidade") || "").trim(),
      tipo_solicitacao: String(fd.get("tipo_solicitacao") || "").trim(),
      status_documentos: String(fd.get("status_documentos") || "Completos"),
      prioridade: String(fd.get("prioridade") || "Normal"),
      previsao_retorno: String(fd.get("previsao_retorno") || "").trim(),
      observacao_publica: String(fd.get("observacao_publica") || "").trim(),
      nota_interna: String(fd.get("nota_interna") || "").trim(),
    };

    const erros = {};
    if (payload.paciente_nome.length < 3 || !temLetrasMinimas(payload.paciente_nome)) {
      erros.paciente_nome = "Informe o nome do paciente (mínimo 3 caracteres).";
    }
    if (!temLetrasMinimas(payload.convenio)) {
      erros.convenio = "Informe o convênio ou 'Particular'.";
    }
    if (!temLetrasMinimas(payload.especialidade)) {
      erros.especialidade = "Informe a especialidade.";
    }
    if (!temLetrasMinimas(payload.tipo_solicitacao)) {
      erros.tipo_solicitacao = "Informe o tipo de solicitação.";
    }
    if (!validarDataBr(payload.previsao_retorno)) {
      erros.previsao_retorno = "Use uma data válida no formato DD/MM/AAAA.";
    }

    if (Object.keys(erros).length > 0) {
      PortalBase.exibirErrosFormulario(form, erros, "Revise os campos destacados antes de salvar.");
      return;
    }

    try {
      const resp = await fetch("/api/solicitacoes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const dados = await resp.json();
      if (!resp.ok) {
        const extraido = PortalBase.extrairErrosApi(dados);
        PortalBase.exibirErrosFormulario(form, extraido.campos, extraido.mensagem);
        return;
      }
      document.getElementById("modal-nova").close();
      PortalBase.mostrarToast(`Solicitação ${dados.protocolo} registrada com sucesso.`);
      alternarVisao("recepcao");
    } catch {
      PortalBase.mostrarToast("Erro ao salvar nova solicitação.");
    }
  }

  async function salvarAtualizacaoTriagem(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fd = new FormData(form);
    const protocolo = String(fd.get("protocolo") || "").trim();
    const payload = {
      status: String(fd.get("status") || ""),
      status_documentos: String(fd.get("status_documentos") || ""),
      previsao_retorno: String(fd.get("previsao_retorno") || "").trim(),
      observacao_publica: String(fd.get("observacao_publica") || "").trim(),
      nota_interna: String(fd.get("nota_interna") || "").trim(),
    };

    if (!validarDataBr(payload.previsao_retorno)) {
      PortalBase.exibirErrosFormulario(
        form,
        { previsao_retorno: "Use uma data válida no formato DD/MM/AAAA." },
        "Corrija os campos destacados antes de salvar."
      );
      return;
    }

    try {
      const resp = await fetch(`/api/solicitacoes/${encodeURIComponent(protocolo)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const dados = await resp.json();
      if (!resp.ok) {
        const extraido = PortalBase.extrairErrosApi(dados);
        PortalBase.exibirErrosFormulario(form, extraido.campos, extraido.mensagem);
        return;
      }
      document.getElementById("modal-triagem").close();
      PortalBase.mostrarToast(`Protocolo ${protocolo} atualizado.`);
      carregarFila();
    } catch {
      PortalBase.mostrarToast("Erro ao atualizar protocolo.");
    }
  }

  async function restaurarDemo() {
    try {
      const resp = await fetch("/api/demo/resetar", { method: "POST" });
      if (!resp.ok) throw new Error();
      PortalBase.mostrarToast("Base demonstrativa restaurada.");
      carregarFila();
    } catch {
      PortalBase.mostrarToast("Não foi possível restaurar a base demo.");
    }
  }

  function inicializar() {
    PortalBase.inicializarTema({ chaveStorage: "clinica_tema" });
    PortalBase.aprimorarSelects();

    document.getElementById("aba-paciente").addEventListener("click", () => alternarVisao("paciente"));
    document.getElementById("aba-recepcao").addEventListener("click", () => alternarVisao("recepcao"));
    document.getElementById("atalho-nova").addEventListener("click", abrirModalNova);
    document.getElementById("btn-nova-solicitacao").addEventListener("click", abrirModalNova);
    document.getElementById("btn-resetar").addEventListener("click", restaurarDemo);

    document.getElementById("form-consulta").addEventListener("submit", (e) => {
      e.preventDefault();
      consultarProtocolo(document.getElementById("input-protocolo").value);
    });

    document.querySelectorAll(".chip-codigo").forEach((chip) => {
      chip.addEventListener("click", () => consultarProtocolo(chip.dataset.protocolo));
    });

    let timerBusca = null;
    document.getElementById("filtro-busca").addEventListener("input", () => {
      clearTimeout(timerBusca);
      timerBusca = setTimeout(carregarFila, 180);
    });
    document.getElementById("filtro-status").addEventListener("change", carregarFila);
    document.getElementById("filtro-especialidade").addEventListener("change", carregarFila);

    document.getElementById("form-nova").addEventListener("submit", salvarNovaSolicitacao);
    document.getElementById("form-triagem").addEventListener("submit", salvarAtualizacaoTriagem);

    document.querySelectorAll("[data-fechar]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dlg = document.getElementById(btn.dataset.fechar);
        if (dlg) dlg.close();
      });
    });

    consultarProtocolo("CL-001");
  }

  document.addEventListener("DOMContentLoaded", inicializar);
})();
