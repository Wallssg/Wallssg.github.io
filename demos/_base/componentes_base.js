/*
 * Componentes Base Reutilizáveis — Wallace Santos (conforme DESIGN.md)
 * - Alternância de tema (sempre abre no claro por padrão)
 * - Dropdown customizado acessível substituindo <select> nativo
 * - Toast de feedback
 */

(function () {
  const SVG_CHEVRON =
    '<svg class="select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>';
  const SVG_CHECK =
    '<svg class="select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>';

  const instanciasSelect = new WeakMap();
  const todosWrappers = new Set();

  function inicializarTema(opcoes) {
    const cfg = Object.assign(
      {
        chaveStorage: "portal_tema",
        botaoId: "tema-toggle",
        iconeLuaId: "icone-lua",
        iconeSolId: "icone-sol",
        textoId: "tema-texto",
      },
      opcoes || {}
    );

    // Regra do DESIGN.md: sempre abre no tema claro, só ativa escuro se salvo explicitamente.
    if (localStorage.getItem(cfg.chaveStorage) === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }

    const botao = document.getElementById(cfg.botaoId);
    const iconeLua = document.getElementById(cfg.iconeLuaId);
    const iconeSol = document.getElementById(cfg.iconeSolId);
    const texto = document.getElementById(cfg.textoId);
    if (!botao) return;

    function atualizarUI() {
      const escuro = document.documentElement.getAttribute("data-theme") === "dark";
      if (iconeLua) iconeLua.classList.toggle("oculto", escuro);
      if (iconeSol) iconeSol.classList.toggle("oculto", !escuro);
      if (texto) texto.textContent = escuro ? "Tema claro" : "Tema escuro";
      botao.setAttribute("aria-label", escuro ? "Ativar tema claro" : "Ativar tema escuro");
    }

    atualizarUI();
    botao.addEventListener("click", () => {
      const escuro = document.documentElement.getAttribute("data-theme") === "dark";
      if (escuro) {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem(cfg.chaveStorage, "light");
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem(cfg.chaveStorage, "dark");
      }
      atualizarUI();
    });
  }

  function fecharTodosDropdowns(exceto) {
    todosWrappers.forEach((wrapper) => {
      if (wrapper !== exceto && wrapper.classList.contains("aberto")) {
        wrapper.classList.remove("aberto", "abrir-cima", "alinhar-direita");
        const gatilho = wrapper.querySelector(".select-gatilho");
        if (gatilho) gatilho.setAttribute("aria-expanded", "false");
      }
    });
  }

  function posicionarMenu(wrapper, menu) {
    wrapper.classList.remove("abrir-cima", "alinhar-direita");
    const rectWrapper = wrapper.getBoundingClientRect();
    const alturaMenu = Math.min(menu.scrollHeight || 220, 260);
    const espacoAbaixo = window.innerHeight - rectWrapper.bottom;
    const espacoAcima = rectWrapper.top;

    if (espacoAbaixo < alturaMenu + 14 && espacoAcima > espacoAbaixo) {
      wrapper.classList.add("abrir-cima");
    }

    const larguraMenu = menu.offsetWidth || rectWrapper.width;
    if (rectWrapper.left + larguraMenu > window.innerWidth - 12) {
      wrapper.classList.add("alinhar-direita");
    }
  }

  function sincronizarSelect(select) {
    const api = instanciasSelect.get(select);
    if (api) api.sincronizar();
  }

  function construirSelectCustom(select) {
    if (instanciasSelect.has(select) || select.hasAttribute("data-nativo")) {
      return;
    }

    const wrapper = document.createElement("div");
    wrapper.className = "select-custom";

    const gatilho = document.createElement("button");
    gatilho.type = "button";
    gatilho.className = "select-gatilho";
    gatilho.setAttribute("aria-haspopup", "listbox");
    gatilho.setAttribute("aria-expanded", "false");
    if (select.getAttribute("aria-label")) {
      gatilho.setAttribute("aria-label", select.getAttribute("aria-label"));
    }

    const textoGatilho = document.createElement("span");
    textoGatilho.className = "select-gatilho-texto";
    gatilho.appendChild(textoGatilho);
    gatilho.insertAdjacentHTML("beforeend", SVG_CHEVRON);

    const menu = document.createElement("ul");
    menu.className = "select-menu";
    menu.setAttribute("role", "listbox");

    let indiceFoco = -1;

    function obterOpcoes() {
      return Array.from(menu.querySelectorAll(".select-opcao"));
    }

    function marcarFoco(idx) {
      const opcoes = obterOpcoes();
      opcoes.forEach((el, i) => el.classList.toggle("foco", i === idx));
      indiceFoco = idx;
      if (opcoes[idx]) {
        opcoes[idx].scrollIntoView({ block: "nearest" });
      }
    }

    function abrir() {
      fecharTodosDropdowns(wrapper);
      wrapper.classList.add("aberto");
      gatilho.setAttribute("aria-expanded", "true");
      posicionarMenu(wrapper, menu);
      const selecionadoIdx = Array.from(select.options).findIndex(
        (opt) => opt.value === select.value
      );
      marcarFoco(selecionadoIdx >= 0 ? selecionadoIdx : 0);
    }

    function fechar() {
      wrapper.classList.remove("aberto", "abrir-cima", "alinhar-direita");
      gatilho.setAttribute("aria-expanded", "false");
      indiceFoco = -1;
    }

    function selecionarValor(valor, dispararEvento) {
      select.value = valor;
      sincronizar();
      fechar();
      if (dispararEvento) {
        select.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }

    function sincronizar() {
      const selecionada = select.options[select.selectedIndex] || select.options[0];
      textoGatilho.textContent = selecionada ? selecionada.textContent : "";

      menu.innerHTML = "";
      Array.from(select.options).forEach((opt) => {
        const li = document.createElement("li");
        li.className = "select-opcao";
        li.setAttribute("role", "option");
        li.dataset.valor = opt.value;
        const ativa = opt.value === select.value;
        if (ativa) {
          li.classList.add("selecionada");
          li.setAttribute("aria-selected", "true");
        } else {
          li.setAttribute("aria-selected", "false");
        }

        const spanTexto = document.createElement("span");
        spanTexto.textContent = opt.textContent;
        li.appendChild(spanTexto);
        li.insertAdjacentHTML("beforeend", SVG_CHECK);

        li.addEventListener("click", (e) => {
          e.stopPropagation();
          selecionarValor(opt.value, true);
          gatilho.focus();
        });
        menu.appendChild(li);
      });
    }

    gatilho.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (wrapper.classList.contains("aberto")) {
        fechar();
      } else {
        abrir();
      }
    });

    gatilho.addEventListener("keydown", (e) => {
      const opcoes = obterOpcoes();
      const aberto = wrapper.classList.contains("aberto");
      if (e.key === "Escape" && aberto) {
        e.preventDefault();
        fechar();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (!aberto) {
          abrir();
        } else {
          marcarFoco((indiceFoco + 1) % opcoes.length);
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (!aberto) {
          abrir();
        } else {
          marcarFoco((indiceFoco - 1 + opcoes.length) % opcoes.length);
        }
      } else if (e.key === "Enter" || e.key === " ") {
        if (aberto && indiceFoco >= 0 && opcoes[indiceFoco]) {
          e.preventDefault();
          selecionarValor(opcoes[indiceFoco].dataset.valor, true);
        }
      } else if (e.key === "Tab" && aberto) {
        fechar();
      }
    });

    select.parentNode.insertBefore(wrapper, select);
    wrapper.appendChild(select);
    wrapper.appendChild(gatilho);
    wrapper.appendChild(menu);
    select.classList.add("select-nativo-oculto");
    select.tabIndex = -1;

    if (select.form) {
      select.form.addEventListener("reset", () => {
        setTimeout(sincronizar, 0);
      });
    }

    sincronizar();
    todosWrappers.add(wrapper);
    instanciasSelect.set(select, { sincronizar, fechar });
  }

  function aprimorarSelects(raiz) {
    const escopo = raiz || document;
    escopo.querySelectorAll("select").forEach(construirSelectCustom);
  }

  function mostrarToast(texto, id) {
    const el = document.getElementById(id || "toast");
    if (!el) return;
    el.textContent = typeof texto === "string" ? texto : "Não foi possível concluir a ação.";
    el.classList.remove("oculto");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.add("oculto"), 3200);
  }

  function limparErrosFormulario(form) {
    if (!form) return;
    form.querySelectorAll(".campo-invalido").forEach((el) => el.classList.remove("campo-invalido"));
    form.querySelectorAll(".campo-erro").forEach((el) => el.remove());
    form.querySelectorAll("[aria-invalid='true']").forEach((el) => el.removeAttribute("aria-invalid"));
    const resumo = form.querySelector(".form-resumo-erro");
    if (resumo) resumo.remove();
  }

  function limparErroCampo(campo) {
    if (!campo) return;
    const label = campo.closest("label");
    if (label) {
      label.classList.remove("campo-invalido");
      const msg = label.querySelector(".campo-erro");
      if (msg) msg.remove();
    }
    campo.removeAttribute("aria-invalid");
  }

  function exibirErrosFormulario(form, errosPorCampo, resumoTexto) {
    if (!form) return;
    limparErrosFormulario(form);

    const topo = form.querySelector(".modal-topo");
    if (resumoTexto) {
      const box = document.createElement("div");
      box.className = "form-resumo-erro";
      box.setAttribute("role", "alert");
      box.textContent = resumoTexto;
      if (topo && topo.parentNode === form) {
        topo.insertAdjacentElement("afterend", box);
      } else {
        form.prepend(box);
      }
    }

    let primeiroCampo = null;
    Object.entries(errosPorCampo || {}).forEach(([nome, mensagem]) => {
      const campo = form.querySelector(`[name="${nome}"]`);
      if (!campo) return;
      const label = campo.closest("label");
      if (label) {
        label.classList.add("campo-invalido");
        const span = document.createElement("span");
        span.className = "campo-erro";
        span.textContent = mensagem;
        label.appendChild(span);
      }
      campo.setAttribute("aria-invalid", "true");
      if (!primeiroCampo) primeiroCampo = campo;
    });

    if (primeiroCampo && typeof primeiroCampo.focus === "function") {
      primeiroCampo.focus();
    }
  }

  function extrairErrosApi(dados, mensagemPadrao) {
    const padrao = mensagemPadrao || "Revise os campos destacados antes de salvar.";
    if (!dados || dados.detail === undefined || dados.detail === null) {
      return { mensagem: padrao, campos: {} };
    }
    if (typeof dados.detail === "string") {
      return { mensagem: dados.detail, campos: {} };
    }
    if (Array.isArray(dados.detail)) {
      const campos = {};
      dados.detail.forEach((item) => {
        const loc = Array.isArray(item.loc) ? item.loc : [];
        const campo = loc[loc.length - 1];
        if (!campo) return;
        let msg = item.msg || "Valor inválido.";
        if (item.type === "string_too_short" && item.ctx && item.ctx.min_length) {
          msg = `Informe pelo menos ${item.ctx.min_length} caracteres.`;
        } else if (item.type === "string_too_long" && item.ctx && item.ctx.max_length) {
          msg = `Máximo de ${item.ctx.max_length} caracteres.`;
        } else if (msg.startsWith("Value error, ")) {
          msg = msg.replace("Value error, ", "");
        }
        campos[String(campo)] = msg;
      });
      return {
        mensagem: Object.keys(campos).length
          ? "Corrija os campos destacados antes de salvar."
          : padrao,
        campos,
      };
    }
    return { mensagem: padrao, campos: {} };
  }

  document.addEventListener("input", (e) => {
    if (e.target && e.target.closest && e.target.closest(".campo-invalido")) {
      limparErroCampo(e.target);
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target && e.target.closest && e.target.closest(".campo-invalido")) {
      limparErroCampo(e.target);
    }
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".select-custom")) {
      fecharTodosDropdowns(null);
    }
  });

  window.addEventListener("resize", () => fecharTodosDropdowns(null));

  window.PortalBase = {
    inicializarTema,
    aprimorarSelects,
    sincronizarSelect,
    mostrarToast,
    limparErrosFormulario,
    exibirErrosFormulario,
    extrairErrosApi,
  };
})();
