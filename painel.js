/*
  PAINEL DA DIREÇÃO
  -----------------
  - Aprovar, recusar ou apagar bilhetes (com alerta automático de palavras sensíveis)
  - Baixar todas as opiniões numa planilha (CSV, abre no Excel)
  - Plano B: criar contas com usuário e senha para os alunos e imprimir os cartões
  - Escolher quem mais da direção pode entrar no painel
*/
import { conectar, erroAmigavel, palavrasProibidas, palavrasAtencao } from "./opinioes-firebase.js?v=2";

const cfg = window.OPINIOES_CONFIG || {};
const raiz = document.getElementById("pn"), btSair = document.getElementById("pnSair");
let api, eu, todas = [], contatos = {}, filtro = "pendente";

function el(tag, attrs = {}, ...filhos) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") e.className = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) e.setAttribute(k, v === true ? "" : v);
  }
  for (const f of filhos.flat()) if (f != null && f !== false) e.append(f.nodeType ? f : document.createTextNode(f));
  return e;
}
const aviso = (t, erro) => el("p", { class: "pn-aviso" + (erro ? " erro" : "") }, t);
const quando = d => d ? d.toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "";
async function acao(bt, fn) { bt.disabled = true; try { await fn(); } catch (e) { alert(erroAmigavel(e)); } finally { bt.disabled = false; } }

/* ---------- telas ---------- */
function telaEntrar(msg) {
  btSair.hidden = true;
  raiz.replaceChildren(el("div", { class: "pn-cartao pn-entrar" },
    el("h2", {}, "Entrar no painel"),
    el("p", {}, "Use a conta Google cadastrada como direção da escola."),
    el("button", { class: "btn-google", type: "button", onclick: async ev => {
        ev.currentTarget.disabled = true;
        try { await api.entrarGoogle(); } catch (e) { telaEntrar(erroAmigavel(e)); }
      } }, el("span", { class: "g", "aria-hidden": "true" }), "Entrar com Google"),
    msg ? aviso(msg, true) : null));
}

function telaSemAcesso() {
  raiz.replaceChildren(el("div", { class: "pn-cartao pn-entrar" },
    el("h2", {}, "Sem acesso"),
    aviso(`A conta ${eu.email} não está cadastrada como direção. Peça para alguém da direção adicionar este e-mail em "Pessoas da direção".`, true)));
}

function painel() {
  raiz.replaceChildren(
    el("section", { class: "pn-cartao" },
      el("h2", {}, "Bilhetes dos alunos"),
      el("p", {}, "Os bilhetes só aparecem no mural do site depois de aprovados. Bilhetes com palavras sensíveis ganham uma borda laranja para você olhar com mais cuidado."),
      el("div", { class: "pn-nums", id: "pnNums" }),
      el("div", { class: "pn-abas", role: "group", "aria-label": "Filtrar bilhetes" },
        ...[["pendente", "Aguardando"], ["aprovada", "No mural"], ["recusada", "Recusados"], ["todas", "Todos"]].map(([v, t]) =>
          el("button", { type: "button", "data-f": v, "aria-pressed": String(filtro === v), onclick: ev => { filtro = v; desenharLista(); } }, t))),
      el("div", { class: "pn-acoes-topo" },
        el("button", { class: "pn-b sim", type: "button", id: "pnAprovarTodos", onclick: ev => acao(ev.currentTarget, aprovarSemAlerta) }, "Aprovar todos os pendentes sem alerta"),
        el("button", { class: "pn-b", type: "button", onclick: baixarCSV }, "Baixar planilha (CSV)")),
      el("div", { class: "pn-lista", id: "pnLista" })),
    secaoCodigo(),
    secaoDirecao()
  );
  api.ouvirTodas(async lista => {
    todas = lista;
    try { contatos = await api.contatos(); } catch { contatos = {}; }
    desenharLista();
  }, e => document.getElementById("pnLista").replaceChildren(aviso(erroAmigavel(e), true)));
}

const alertaDe = o => [...palavrasProibidas(o.texto), ...palavrasAtencao(o.texto)];

function desenharLista() {
  const n = s => todas.filter(o => o.status === s).length;
  document.getElementById("pnNums").replaceChildren(
    ...[["pendente", "aguardando"], ["aprovada", "no mural"], ["recusada", "recusados"]].map(([s, t]) =>
      el("div", { class: "pn-num" }, el("b", {}, String(n(s))), el("span", {}, t))));
  document.querySelectorAll("[data-f]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.f === filtro)));
  const lista = todas.filter(o => filtro === "todas" || o.status === filtro)
    .sort((a, b) => (api.hora(b.criadoEm) || 0) - (api.hora(a.criadoEm) || 0));
  const caixa = document.getElementById("pnLista");
  if (!lista.length) return caixa.replaceChildren(el("p", { class: "pn-vazio" }, filtro === "pendente" ? "Nenhum bilhete esperando. Tudo em dia!" : "Nada por aqui."));
  caixa.replaceChildren(...lista.map(o => {
    const c = contatos[o.id] || {}, alerta = alertaDe(o);
    const b = (cls, txt, fn) => el("button", { class: "pn-b " + cls, type: "button", onclick: ev => acao(ev.currentTarget, fn) }, txt);
    return el("article", { class: "pn-item" + (alerta.length ? " alerta" : "") },
      el("div", {},
        el("q", {}, o.texto),
        el("p", { class: "pn-meta" }, el("b", {}, o.nome), " · ", o.etapa, " · enviado em ", quando(api.hora(o.criadoEm)),
          (c.nomeCompleto || c.email) ? el("span", {}, el("br"), "Nome completo: ", c.nomeCompleto || "", c.email ? " · " + c.email : "") : null,
          o.revisadoPor ? el("span", {}, el("br"), `Revisado por ${o.revisadoPor}`) : null),
        alerta.length ? el("span", { class: "pn-flag" }, "Atenção: " + alerta.join(", ")) : null),
      el("div", { class: "pn-botoes" },
        o.status !== "aprovada" ? b("sim", "Aprovar", () => api.revisar(o.id, "aprovada", eu.email)) : null,
        o.status === "aprovada" ? b("nao", "Tirar do mural", () => api.revisar(o.id, "recusada", eu.email)) : null,
        o.status === "pendente" ? b("nao", "Recusar", () => api.revisar(o.id, "recusada", eu.email)) : null,
        b("fraco", "Apagar", async () => { if (confirm("Apagar este bilhete de vez?")) await api.excluir(o.id); })));
  }));
}

async function aprovarSemAlerta() {
  const alvo = todas.filter(o => o.status === "pendente" && !alertaDe(o).length);
  if (!alvo.length) return alert("Não há bilhetes pendentes sem alerta.");
  if (!confirm(`Aprovar ${alvo.length} bilhete(s) de uma vez?`)) return;
  for (const o of alvo) await api.revisar(o.id, "aprovada", eu.email);
}

function baixar(nome, linhas) {
  const csv = "﻿" + linhas.map(l => l.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(";")).join("\r\n");
  const a = el("a", { href: URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" })), download: nome });
  document.body.append(a); a.click(); a.remove();
}
function baixarCSV() {
  baixar(`opinioes-dom-barreto-${new Date().toISOString().slice(0, 10)}.csv`, [
    ["Situação", "Bilhete", "Nome no mural", "Etapa", "Nome completo", "E-mail", "Enviado em", "Revisado por"],
    ...todas.map(o => { const c = contatos[o.id] || {}; return [o.status, o.texto, o.nome, o.etapa, c.nomeCompleto, c.email, quando(api.hora(o.criadoEm)), o.revisadoPor]; })
  ]);
}

/* ---------- plano B: contas com usuário e senha ---------- */
const semAcento = t => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z ]/g, "").trim();
function gerarUsuario(nome, usados) {
  const p = semAcento(nome).split(/\s+/).filter(Boolean);
  const base = (p[0] || "aluno") + "." + (p.length > 1 ? p[p.length - 1][0] : "a");
  let u;
  do u = base + String(Math.floor(10 + Math.random() * 90)); while (usados.has(u));
  usados.add(u); return u;
}
function gerarSenha() {
  const c = "abcdefghjkmnpqrstuvwxyz23456789", r = crypto.getRandomValues(new Uint32Array(8));
  return [...r].map(x => c[x % c.length]).join("");
}

function secaoContas() {
  const saida = el("div");
  const form = el("form", { class: "pn-form", onsubmit: async ev => {
      ev.preventDefault();
      const nomes = ev.target.nomes.value.split("\n").map(s => s.trim()).filter(Boolean);
      const etapa = ev.target.etapa.value;
      if (!nomes.length) return saida.replaceChildren(aviso("Cole pelo menos um nome.", true));
      if (nomes.length > 60) return saida.replaceChildren(aviso("Crie no máximo 60 contas por vez (uma turma). O Firebase limita muitos cadastros seguidos.", true));
      const bt = ev.target.querySelector("button"); bt.disabled = true;
      const usados = new Set((await api.contasEscola().catch(() => [])).map(a => a.usuario));
      const feitas = [], falhas = [];
      for (const [i, nome] of nomes.entries()) {
        bt.textContent = `Criando ${i + 1} de ${nomes.length}…`;
        const usuario = gerarUsuario(nome, usados), senha = gerarSenha();
        try { await api.criarContaEscola(usuario, senha, { nome, etapa }); feitas.push({ nome, usuario, senha, etapa }); }
        catch (e) { falhas.push(`${nome}: ${erroAmigavel(e)}`); }
      }
      bt.disabled = false; bt.textContent = "Criar contas";
      ev.target.nomes.value = "";
      mostrarCriadas(saida, feitas, falhas);
      listarContas();
    } },
    el("div", { class: "pn-linha" },
      el("label", {}, "Nomes dos alunos (um por linha)", el("textarea", { name: "nomes", rows: "6", placeholder: "Maria Aparecida Silva\nJoão Pedro Santos" })),
      el("label", {}, "Etapa", el("select", { name: "etapa" }, ...(cfg.etapas || []).map(t => el("option", { value: t }, t))))),
    el("button", { class: "pn-b sim", type: "submit" }, "Criar contas"));
  return el("section", { class: "pn-cartao" },
    el("h2", {}, "Contas com usuário e senha"),
    el("p", {}, "Use só se algum aluno não conseguir entrar com a conta Google da escola. Você cola os nomes, o painel cria um usuário e uma senha para cada um e prepara cartões para imprimir e entregar."),
    form, saida,
    el("details", { class: "pn-det" }, el("summary", { onclick: listarContas }, "Ver contas já criadas"), el("div", { id: "pnContas" })));
}

function mostrarCriadas(saida, feitas, falhas) {
  document.getElementById("pnCartoes").replaceChildren(...feitas.map(f => el("div", {},
    el("b", {}, "EE Dom Barreto · Mural de opiniões"), el("br"), f.nome, " (", f.etapa, ")", el("br"),
    "Usuário: ", el("b", {}, f.usuario), el("br"), "Senha: ", el("b", {}, f.senha), el("br"),
    el("small", {}, "No site, vá em Mural de opiniões > Recebeu usuário e senha da direção?"))));
  saida.replaceChildren(...[
    feitas.length ? aviso(`${feitas.length} conta(s) criada(s). Anote ou imprima agora: as senhas não podem ser vistas de novo depois que você sair desta tela.`) : null,
    falhas.length ? aviso("Não foi possível criar: " + falhas.join(" · "), true) : null,
    feitas.length ? el("table", { class: "pn-tab" }, el("thead", {}, el("tr", {}, el("th", {}, "Aluno"), el("th", {}, "Usuário"), el("th", {}, "Senha"))),
      el("tbody", {}, ...feitas.map(f => el("tr", {}, el("td", {}, f.nome), el("td", {}, el("code", {}, f.usuario)), el("td", {}, el("code", {}, f.senha)))))) : null,
    feitas.length ? el("div", { class: "pn-acoes-topo", style: "margin-top:14px" },
      el("button", { class: "pn-b sim", type: "button", onclick: () => print() }, "Imprimir cartões"),
      el("button", { class: "pn-b", type: "button", onclick: () => baixar("contas-mural.csv", [["Aluno", "Etapa", "Usuário", "Senha"], ...feitas.map(f => [f.nome, f.etapa, f.usuario, f.senha])]) }, "Baixar lista (CSV)")) : null].filter(Boolean));
}

async function listarContas() {
  const alvo = document.getElementById("pnContas");
  alvo.replaceChildren(aviso("Carregando…"));
  try {
    const contas = (await api.contasEscola()).sort((a, b) => a.nome.localeCompare(b.nome));
    if (!contas.length) return alvo.replaceChildren(el("p", { class: "pn-vazio" }, "Nenhuma conta criada ainda."));
    alvo.replaceChildren(el("table", { class: "pn-tab" },
      el("thead", {}, el("tr", {}, el("th", {}, "Aluno"), el("th", {}, "Etapa"), el("th", {}, "Usuário"), el("th", {}, ""))),
      el("tbody", {}, ...contas.map(a => el("tr", {}, el("td", {}, a.nome), el("td", {}, a.etapa), el("td", {}, el("code", {}, a.usuario)),
        el("td", {}, el("button", { class: "pn-b fraco", type: "button", onclick: ev => acao(ev.currentTarget, async () => {
          if (confirm(`Desativar a conta de ${a.nome}? Ela não poderá mais escrever no mural.`)) { await api.removerContaEscola(a.id); listarContas(); }
        }) }, "Desativar")))))));
  } catch (e) { alvo.replaceChildren(aviso(erroAmigavel(e), true)); }
}

/* ---------- código da escola (alunos sem conta) ---------- */
function secaoCodigo() {
  const atual = el("b", {}, "…");
  const ler = async () => { const c = await api.lerCodigo().catch(() => ""); atual.textContent = c || "nenhum (o mural ainda não aceita bilhetes)"; };
  ler();
  return el("section", { class: "pn-cartao" },
    el("h2", {}, "Código da escola"),
    el("p", {}, "Para mandar um bilhete, o aluno escreve o nome e este código. Passe o código na sala de aula ou escreva no quadro. Se ele vazar para fora da escola, é só trocar aqui: os bilhetes já enviados continuam valendo."),
    el("p", {}, "Código atual: ", atual),
    el("form", { class: "pn-form pn-linha", onsubmit: ev => {
        ev.preventDefault();
        const c = ev.target.codigo.value.trim();
        if (c.length < 4) return alert("Use um código com pelo menos 4 letras ou números.");
        acao(ev.target.querySelector("button"), async () => { await api.salvarCodigo(c, eu.email); ev.target.reset(); await ler(); });
      } },
      el("label", {}, "Novo código", el("input", { name: "codigo", maxlength: "40", autocomplete: "off", placeholder: "ex.: DOMBARRETO2026" })),
      el("button", { class: "pn-b sim", type: "submit" }, "Salvar código")));
}

/* ---------- pessoas da direção ---------- */
function secaoDirecao() {
  const lista = el("ul", { id: "pnAdmins" });
  const desenhar = async () => {
    const adms = await api.admins().catch(() => []);
    lista.replaceChildren(...adms.map(e => el("li", {}, e, " ",
      e !== eu.email ? el("button", { class: "pn-b fraco", type: "button", onclick: ev => acao(ev.currentTarget, async () => {
        if (confirm(`Tirar ${e} da direção?`)) { await api.removerAdmin(e); desenhar(); }
      }) }, "remover") : el("small", {}, "(você)"))));
  };
  desenhar();
  return el("section", { class: "pn-cartao" },
    el("h2", {}, "Pessoas da direção"),
    el("p", {}, "Só estes e-mails entram no painel. Use contas Gmail comuns: as contas @servidor.educacao.sp.gov.br podem ser bloqueadas pela Secretaria da Educação."),
    lista,
    el("form", { class: "pn-form pn-linha", onsubmit: ev => {
        ev.preventDefault();
        const e = ev.target.email.value.trim().toLowerCase();
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) return alert("Digite um e-mail válido.");
        acao(ev.target.querySelector("button"), async () => { await api.adicionarAdmin(e); ev.target.reset(); desenhar(); });
      } },
      el("label", {}, "Adicionar e-mail", el("input", { name: "email", type: "email", placeholder: "nome@gmail.com" })),
      el("button", { class: "pn-b sim", type: "submit" }, "Adicionar")));
}

/* ---------- início ---------- */
(async () => {
  if (!cfg.firebase && !window.__opinioesFake) {
    raiz.replaceChildren(el("div", { class: "pn-cartao pn-entrar" }, el("h2", {}, "Mural ainda não ativado"),
      el("p", {}, "Preencha o arquivo opinioes-config.js seguindo o guia OPINIOES-COMO-ATIVAR.md.")));
    return;
  }
  try { api = await conectar(cfg); } catch {
    raiz.replaceChildren(aviso("Não foi possível conectar ao Firebase. Abra o painel pelo site publicado no GitHub.", true)); return;
  }
  btSair.addEventListener("click", () => api.sair());
  api.aoMudarUsuario(async u => {
    eu = u;
    if (!u) return telaEntrar();
    btSair.hidden = false;
    raiz.replaceChildren(el("p", { class: "pn-vazio" }, "Conferindo acesso…"));
    (await api.souAdmin(u.email)) ? painel() : telaSemAcesso();
  });
})();
