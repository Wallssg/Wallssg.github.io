/*
 * Lógica da demonstração interativa do Protótipo 3 (Automação de Planilhas e Relatórios).
 * Utiliza window.PortalBase (../_base/componentes_base.js) e window.DADOS_DEMO_PLANILHAS.
 */
(function () {
  const DADOS = window.DADOS_DEMO_PLANILHAS;
  if (!DADOS) return;

  let indiceFilialAtiva = 0;

  function escaparHtml(texto) {
    return String(texto ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function formatarMoeda(valor) {
    return Number(valor || 0).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  function classeFlag(nivel) {
    if (nivel === "erro") return "st-erro";
    if (nivel === "aviso") return "st-aviso";
    if (nivel === "info") return "st-info";
    return "st-sucesso";
  }

  function alternarVisao(qual) {
    const ehAntes = qual === "antes";
    document.getElementById("visao-antes").classList.toggle("ativa", ehAntes);
    document.getElementById("visao-depois").classList.toggle("ativa", !ehAntes);

    const abaAntes = document.getElementById("aba-antes");
    const abaDepois = document.getElementById("aba-depois");
    abaAntes.classList.toggle("ativa", ehAntes);
    abaDepois.classList.toggle("ativa", !ehAntes);
    abaAntes.setAttribute("aria-selected", String(ehAntes));
    abaDepois.setAttribute("aria-selected", String(!ehAntes));
  }

  function alternarSubaba(nome) {
    document.querySelectorAll(".subtabs-excel .subtab").forEach((btn) => {
      const ativa = btn.dataset.subtab === nome;
      btn.classList.toggle("ativa", ativa);
      btn.setAttribute("aria-selected", String(ativa));
    });
    ["resumo", "alertas", "base"].forEach((id) => {
      document.getElementById(`painel-${id}`).classList.toggle("ativa", id === nome);
    });
  }

  function simularConsolidacao() {
    alternarVisao("depois");
    alternarSubaba("resumo");
    const k = DADOS.kpis;
    PortalBase.mostrarToast(
      `Consolidação concluída: ${k.planilhas_lidas} planilhas unificadas em ${k.registros_consolidados} registros (${k.duplicados_removidos} duplicados removidos).`
    );
  }

  function renderizarKpisAntes() {
    const k = DADOS.kpis;
    const cards = [
      { label: "Planilhas recebidas", valor: k.planilhas_lidas },
      { label: "Registros brutos", valor: k.registros_brutos },
      { label: "Duplicidades detectadas", valor: k.duplicados_removidos },
      { label: "Alertas de severidade alta", valor: k.alertas_alta },
    ];
    document.getElementById("kpis-antes").innerHTML = cards
      .map(
        (c) => `
          <div class="kpi-celula">
            <span class="kpi-label">${escaparHtml(c.label)}</span>
            <span class="kpi-valor tabular">${escaparHtml(c.valor)}</span>
          </div>`
      )
      .join("");
  }

  function renderizarTabsFiliais() {
    const container = document.getElementById("tabs-filiais");
    container.innerHTML = DADOS.entradas
      .map(
        (ent, idx) => `
          <button
            type="button"
            class="subtab ${idx === indiceFilialAtiva ? "ativa" : ""}"
            role="tab"
            aria-selected="${idx === indiceFilialAtiva ? "true" : "false"}"
            data-filial="${idx}"
          >
            ${escaparHtml(ent.rotulo)} (${ent.total_linhas})
          </button>`
      )
      .join("");

    container.querySelectorAll("[data-filial]").forEach((btn) => {
      btn.addEventListener("click", () => {
        indiceFilialAtiva = Number(btn.dataset.filial);
        renderizarTabsFiliais();
        renderizarTabelaEntrada();
      });
    });
  }

  function renderizarTabelaEntrada() {
    const filial = DADOS.entradas[indiceFilialAtiva];
    if (!filial) return;

    document.getElementById("arquivo-meta").textContent =
      `Arquivo: ${filial.arquivo} · ${filial.total_linhas} linhas`;

    const tbody = document.getElementById("tabela-entrada");
    tbody.innerHTML = filial.linhas
      .map((linha) => {
        const temProblema = linha.flags && linha.flags.length > 0;
        const clienteHtml = linha.cliente.trim()
          ? escaparHtml(linha.cliente)
          : '<span class="texto-vazio">(vazio)</span>';
        const flagsHtml = temProblema
          ? linha.flags
              .map(
                (f) => `
                  <span class="status-tag ${classeFlag(f.nivel)}">
                    <span class="status-ponto"></span>
                    <span>${escaparHtml(f.texto)}</span>
                  </span>`
              )
              .join("")
          : `<span class="status-tag st-sucesso"><span class="status-ponto"></span><span>Sem pendências</span></span>`;

        return `
          <tr class="${temProblema ? "linha-alerta" : ""}">
            <td class="celula-nowrap">
              <div class="celula-principal tabular">${escaparHtml(linha.codigo_pedido)}</div>
              <div class="celula-sub tabular">Linha ${linha.linha_excel} · ${escaparHtml(linha.data_pedido)}</div>
            </td>
            <td>${clienteHtml}</td>
            <td>${escaparHtml(linha.categoria)}</td>
            <td class="celula-nowrap tabular">${escaparHtml(linha.valor_bruto)}</td>
            <td class="celula-nowrap">
              <div>NF: ${escaparHtml(linha.status_nf)}</div>
              <div class="celula-sub">${escaparHtml(linha.status_entrega)}</div>
            </td>
            <td><div class="flags-lista">${flagsHtml}</div></td>
          </tr>`;
      })
      .join("");
  }

  function renderizarKpisDepois() {
    const k = DADOS.kpis;
    const cards = [
      { label: "Registros únicos", valor: String(k.registros_consolidados), alvo: "base" },
      { label: "Duplicados removidos", valor: String(k.duplicados_removidos), alvo: "alertas" },
      { label: "Alertas totais", valor: `${k.total_alertas} (${k.alertas_alta} alta)`, alvo: "alertas" },
      { label: "Faturamento válido", valor: formatarMoeda(k.faturamento_total), alvo: "resumo" },
      { label: "Ticket médio", valor: formatarMoeda(k.ticket_medio), alvo: "resumo" },
    ];
    const el = document.getElementById("kpis-depois");
    el.innerHTML = cards
      .map(
        (c) => `
          <button type="button" class="kpi-celula" data-subtab-alvo="${c.alvo}">
            <span class="kpi-label">${escaparHtml(c.label)}</span>
            <span class="kpi-valor tabular">${escaparHtml(c.valor)}</span>
          </button>`
      )
      .join("");

    el.querySelectorAll("[data-subtab-alvo]").forEach((btn) => {
      btn.addEventListener("click", () => alternarSubaba(btn.dataset.subtabAlvo));
    });
  }

  function renderizarResumo() {
    document.getElementById("tabela-unidades").innerHTML = DADOS.resumo_unidades
      .map(
        (u) => `
          <tr>
            <td class="celula-principal">${escaparHtml(u.unidade)}</td>
            <td class="tabular">${u.pedidos}</td>
            <td class="tabular">${u.nf_pendente}</td>
            <td class="tabular">${u.atrasados}</td>
            <td class="celula-nowrap tabular celula-principal">${formatarMoeda(u.faturamento)}</td>
          </tr>`
      )
      .join("");

    document.getElementById("tabela-categorias").innerHTML = DADOS.resumo_categorias
      .map(
        (c) => `
          <tr>
            <td class="celula-principal">${escaparHtml(c.categoria)}</td>
            <td class="tabular">${c.pedidos}</td>
            <td class="celula-nowrap tabular celula-principal">${formatarMoeda(c.faturamento)}</td>
          </tr>`
      )
      .join("");
  }

  function renderizarAlertas() {
    const busca = document.getElementById("filtro-alerta-busca").value.trim().toLowerCase();
    const severidade = document.getElementById("filtro-severidade").value;

    const filtrados = DADOS.alertas.filter((a) => {
      if (severidade && a.severidade !== severidade) return false;
      if (busca) {
        const campos = [a.tipo, a.codigo_pedido, a.unidade, a.detalhe, a.arquivo];
        return campos.some((c) => String(c || "").toLowerCase().includes(busca));
      }
      return true;
    });

    const tbody = document.getElementById("tabela-alertas");
    if (!filtrados.length) {
      tbody.innerHTML =
        '<tr><td colspan="6" class="tabela-vazia">Nenhum alerta encontrado para os filtros aplicados.</td></tr>';
      return;
    }

    tbody.innerHTML = filtrados
      .map((a) => {
        const cls = a.severidade === "Alta" ? "st-erro" : "st-aviso";
        return `
          <tr>
            <td class="celula-nowrap">
              <span class="status-tag ${cls}">
                <span class="status-ponto"></span>
                <span>${escaparHtml(a.severidade)}</span>
              </span>
            </td>
            <td class="celula-principal">${escaparHtml(a.tipo)}</td>
            <td class="celula-nowrap tabular">${escaparHtml(a.codigo_pedido)}</td>
            <td class="celula-nowrap">${escaparHtml(a.unidade)}</td>
            <td>${escaparHtml(a.detalhe)}</td>
            <td class="celula-sub">${escaparHtml(a.arquivo)}</td>
          </tr>`;
      })
      .join("");
  }

  function preencherSelectUnidades() {
    const select = document.getElementById("filtro-unidade");
    const unidades = DADOS.resumo_unidades.map((u) => u.unidade);
    select.innerHTML =
      '<option value="">Todas as unidades</option>' +
      unidades.map((u) => `<option value="${escaparHtml(u)}">${escaparHtml(u)}</option>`).join("");
  }

  function renderizarBase() {
    const busca = document.getElementById("filtro-base-busca").value.trim().toLowerCase();
    const unidade = document.getElementById("filtro-unidade").value;

    const filtrados = DADOS.base_consolidada.filter((r) => {
      if (unidade && r.unidade !== unidade) return false;
      if (busca) {
        const campos = [r.codigo_pedido, r.cliente, r.categoria, r.unidade, r.status_nf, r.status_entrega];
        return campos.some((c) => String(c || "").toLowerCase().includes(busca));
      }
      return true;
    });

    const tbody = document.getElementById("tabela-base");
    if (!filtrados.length) {
      tbody.innerHTML =
        '<tr><td colspan="6" class="tabela-vazia">Nenhum registro encontrado para os filtros aplicados.</td></tr>';
      return;
    }

    tbody.innerHTML = filtrados
      .map((r) => {
        const clsEntrega =
          r.status_entrega === "Entregue"
            ? "st-sucesso"
            : r.status_entrega === "Atrasado"
            ? "st-erro"
            : r.status_entrega === "Em trânsito"
            ? "st-info"
            : "st-neutro";

        return `
          <tr>
            <td class="celula-nowrap">
              <div class="celula-principal tabular">${escaparHtml(r.codigo_pedido)}</div>
              <div class="celula-sub tabular">${escaparHtml(r.data_pedido)}</div>
            </td>
            <td class="celula-principal">${escaparHtml(r.cliente)}</td>
            <td>${escaparHtml(r.categoria)}</td>
            <td class="celula-nowrap">${escaparHtml(r.unidade)}</td>
            <td class="celula-nowrap tabular celula-principal">${formatarMoeda(r.valor)}</td>
            <td class="celula-nowrap">
              <span class="status-tag ${clsEntrega}">
                <span class="status-ponto"></span>
                <span>${escaparHtml(r.status_entrega)}</span>
              </span>
              <div class="celula-sub">NF: ${escaparHtml(r.status_nf)}</div>
            </td>
          </tr>`;
      })
      .join("");
  }

  function inicializar() {
    preencherSelectUnidades();
    PortalBase.inicializarTema({ chaveStorage: "planilhas_tema" });
    PortalBase.aprimorarSelects();

    document.getElementById("aba-antes").addEventListener("click", () => alternarVisao("antes"));
    document.getElementById("aba-depois").addEventListener("click", () => alternarVisao("depois"));
    document.getElementById("btn-consolidar").addEventListener("click", simularConsolidacao);
    document.getElementById("atalho-consolidar").addEventListener("click", simularConsolidacao);
    document.getElementById("btn-voltar-antes").addEventListener("click", () => alternarVisao("antes"));

    document.querySelectorAll(".subtabs-excel .subtab").forEach((btn) => {
      btn.addEventListener("click", () => alternarSubaba(btn.dataset.subtab));
    });

    document.getElementById("filtro-alerta-busca").addEventListener("input", renderizarAlertas);
    document.getElementById("filtro-severidade").addEventListener("change", renderizarAlertas);
    document.getElementById("filtro-base-busca").addEventListener("input", renderizarBase);
    document.getElementById("filtro-unidade").addEventListener("change", renderizarBase);

    renderizarKpisAntes();
    renderizarTabsFiliais();
    renderizarTabelaEntrada();
    renderizarKpisDepois();
    renderizarResumo();
    renderizarAlertas();
    renderizarBase();
  }

  document.addEventListener("DOMContentLoaded", inicializar);
})();
