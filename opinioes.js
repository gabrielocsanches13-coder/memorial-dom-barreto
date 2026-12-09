/*
  MURAL DE OPINIÕES DOS ALUNOS
  ----------------------------
  Mostra os bilhetes aprovados pela direção num "varal" e deixa o aluno
  escrever o seu só com o nome e o código da escola (definido pela direção no painel).
  Por baixo, o site usa o login anônimo do Firebase, que o aluno nem vê.
  (O login com a conta Google da escola foi tirado: a Secretaria da Educação
  bloqueia apps de fora nas contas @al.educacao.sp.gov.br, erro access_not_configured.)
  As regras de quem pode ler e escrever ficam no Firebase (ferramentas/firestore.rules),
  não aqui: mesmo que alguém mexa neste arquivo, o banco recusa o que não for permitido.
*/
import { conectar, erroAmigavel, palavrasProibidas } from "./opinioes-firebase.js?v=2";

const cfg = window.OPINIOES_CONFIG || {};
const $ = id => document.getElementById(id);
const caixa = $("opCaixa"), bilhetes = $("varalBilhetes"), vazio = $("varalVazio"), conta = $("varalConta");
const calmo = () => document.documentElement.classList.contains("calmo") || matchMedia("(prefers-reduced-motion: reduce)").matches;

let api = null, usuario = null, extra = null, enviando = false;

/* ---------- utilidades ---------- */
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
const dataCurta = d => d ? d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" }).replace(/ de /g, " ").replace(".", "") : "";
const primeiroNome = n => (String(n || "").trim().split(/\s+/)[0] || "").replace(/^./, c => c.toUpperCase()).slice(0, 20);
const dominioOk = email => email.toLowerCase().endsWith("@" + cfg.dominioAlunos);
const contaDaEscola = email => email.toLowerCase().endsWith("@" + cfg.dominioContasEscola);

function aviso(texto, tipo = "info") {
  return el("p", { class: "op-aviso " + tipo, role: tipo === "erro" ? "alert" : "status" }, texto);
}
function trocar(...filhos) {
  caixa.replaceChildren(...filhos.filter(Boolean));
  if (!calmo()) caixa.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 450, easing: "cubic-bezier(.22,1,.36,1)" });
}

/* ---------- o varal ---------- */
const cores = ["c1", "c2", "c3", "c4"];
function desenharMural(lista) {
  const ord = [...lista].sort((a, b) => (api.hora(b.aprovadaEm) || 0) - (api.hora(a.aprovadaEm) || 0));
  conta.textContent = ord.length ? `${ord.length} ${ord.length === 1 ? "bilhete no varal" : "bilhetes no varal"}` : "";
  vazio.hidden = ord.length > 0;
  if (!ord.length) vazio.textContent = "O varal ainda está vazio. Que tal escrever o primeiro bilhete?";
  const antigos = new Set([...bilhetes.children].map(b => b.dataset.id));
  bilhetes.replaceChildren(...ord.map((o, i) => {
    const b = el("figure", { class: `bilhete ${cores[i % 4]}`, "data-id": o.id, style: `--i:${i % 7};--g:${((i * 37) % 9) - 4}` },
      el("span", { class: "prendedor", "aria-hidden": "true" }),
      el("blockquote", {}, el("p", {}, o.texto)),
      el("figcaption", {}, el("b", {}, o.nome || "Aluno"), " · ", o.etapa || "", el("small", {}, dataCurta(api.hora(o.aprovadaEm))))
    );
    if (antigos.size && !antigos.has(o.id)) b.classList.add("novo");
    return b;
  }));
}

/* ---------- telas da caixa do aluno ---------- */
function telaEntrar(msg) {
  const form = el("form", { class: "op-senha", onsubmit: async ev => {
      ev.preventDefault();
      const f = ev.target, bt = f.querySelector("button");
      bt.disabled = true; bt.textContent = "Entrando…";
      try { await api.entrarSenha(f.usuario.value, f.senha.value); }
      catch (e) { f.querySelector(".op-erro").replaceChildren(aviso(erroAmigavel(e), "erro")); bt.disabled = false; bt.textContent = "Entrar"; }
    } },
    el("label", {}, "Usuário", el("input", { name: "usuario", autocomplete: "username", required: true, autocapitalize: "none", spellcheck: "false" })),
    el("label", {}, "Senha", el("input", { name: "senha", type: "password", autocomplete: "current-password", required: true })),
    el("button", { class: "btn verde", type: "submit" }, "Entrar"),
    el("div", { class: "op-erro" })
  );
  trocar(
    el("div", { class: "op-entrar" },
      el("h3", {}, "Escreva o seu bilhete"),
      el("p", {}, "Entre com o usuário e a senha que você recebeu da direção da escola. Ainda não recebeu? Peça na secretaria."),
      msg ? aviso(msg, "erro") : null,
      form
    )
  );
  return caixa;
}

function telaContaErrada() {
  trocar(el("div", { class: "op-entrar" },
    el("h3", {}, "Escreva o seu bilhete"),
    aviso(`Você entrou com ${usuario.email}. Para escrever no mural, saia desta conta e use o seu nome e o código da escola.`, "erro"),
    el("button", { class: "btn verde", type: "button", onclick: () => api.sair() }, "Sair desta conta")
  ));
}

function cabecalhoConta() {
  if (!usuario || usuario.anonimo) return null;
  return el("div", { class: "op-quem" },
    el("span", { class: "op-avatar", "aria-hidden": "true" }, (extra?.nome || usuario.nome || "A").trim()[0].toUpperCase()),
    el("span", {}, "Conectado como ", el("b", {}, extra?.nome || usuario.nome || "aluno")),
    el("button", { class: "op-link", type: "button", onclick: () => api.sair() }, "Sair")
  );
}

function telaStatus(minha) {
  const rot = { pendente: ["Aguardando a direção", "Seu bilhete chegou! A direção vai ler e, se aprovar, ele aparece no varal."],
                aprovada: ["Publicado no varal", "Seu bilhete está no mural. Obrigado por contar o que a Dom Barreto significa para você!"],
                recusada: ["Não aprovado", "A direção não aprovou este bilhete. Você pode apagá-lo e escrever outro."] }[minha.status] || ["", ""];
  trocar(cabecalhoConta(), el("div", { class: "op-status " + minha.status },
    el("span", { class: "op-selo" }, rot[0]),
    el("blockquote", {}, minha.texto),
    el("p", {}, rot[1]),
    minha.status !== "aprovada" ? el("button", { class: "op-link", type: "button", onclick: async () => {
        if (!confirmarApagar()) return;
        try { await api.apagarMinha(usuario.uid); telaFormulario(); } catch (e) { caixa.append(aviso(erroAmigavel(e), "erro")); }
      } }, "Apagar e escrever outro") : null
  ));
}
function confirmarApagar() { return window.__opinioesFake ? true : window.confirm("Apagar este bilhete?"); }

function telaFormulario() {
  // Sem conta (login anônimo, invisível): o aluno escreve o nome e o código da escola.
  const semConta = !usuario || usuario.anonimo;
  const nome = semConta ? "" : primeiroNome(extra?.nome || usuario.nome);
  const etapaFixa = extra?.etapa;
  const min = cfg.minCaracteres || 20, max = cfg.maxCaracteres || 500;
  const cont = el("span", { class: "op-cont", "aria-live": "polite" }, `0/${max}`);
  const erro = el("div", { class: "op-erro" });
  const ta = el("textarea", { name: "texto", rows: "5", maxlength: String(max), required: true,
    placeholder: "O que a Dom Barreto significa para você? Uma lembrança, um professor, um lugar do prédio de que você gosta…",
    oninput: ev => { const n = ev.target.value.trim().length; cont.textContent = `${n}/${max}`; cont.classList.toggle("ok", n >= min); } });
  const form = el("form", { class: "op-form", onsubmit: async ev => {
      ev.preventDefault();
      const f = ev.target, texto = f.texto.value.trim().replace(/\s+\n/g, "\n");
      erro.replaceChildren();
      const nomeDigitado = semConta ? f.nome.value.trim().replace(/\s+/g, " ") : "";
      if (semConta && nomeDigitado.length < 2) return erro.append(aviso("Escreva o seu nome.", "erro"));
      if (texto.length < min) return erro.append(aviso(`Escreva pelo menos ${min} caracteres.`, "erro"));
      const ruins = palavrasProibidas(texto + " " + nomeDigitado);
      if (ruins.length) return erro.append(aviso("Seu bilhete tem palavras que não podem aparecer no mural da escola. Reescreva com outras palavras.", "erro"));
      if (semConta && !f.codigo.value.trim()) return erro.append(aviso("Escreva o código da escola.", "erro"));
      if (!f.aceite.checked) return erro.append(aviso("Marque a caixa de autorização para enviar.", "erro"));
      const bt = f.querySelector("button[type=submit]"); bt.disabled = true; bt.textContent = "Enviando…";
      const nomePublico = f.anonimo.checked ? "Aluno(a)" : (semConta ? primeiroNome(nomeDigitado) : nome) || "Aluno(a)";
      const publico = { texto, nome: nomePublico, etapa: etapaFixa || f.etapa.value };
      try {
        if (semConta) {
          enviando = true;
          if (!usuario) { const cred = await api.entrarAnonimo(); usuario = { uid: cred.user.uid, email: "", nome: "", anonimo: true }; }
          await api.enviarOpiniao(usuario.uid, publico, { nomeCompleto: nomeDigitado.slice(0, 80), codigo: f.codigo.value.trim() });
        } else {
          await api.enviarOpiniao(usuario.uid, publico, { email: usuario.email, nomeCompleto: extra?.nome || usuario.nome || "" });
        }
        enviando = false;
        telaStatus({ ...publico, status: "pendente" });
        confeteBilhete();
      } catch (e) {
        enviando = false;
        bt.disabled = false; bt.textContent = "Pendurar no varal";
        const c = (e && e.code) || "";
        erro.append(aviso(semConta && c.includes("permission-denied")
          ? "Código da escola incorreto. Confira com a direção ou com o seu professor."
          : erroAmigavel(e), "erro"));
      }
    } },
    semConta ? el("label", { class: "op-campo curto" }, "Seu nome", el("input", { name: "nome", required: true, maxlength: "60", autocomplete: "name" })) : null,
    el("label", { class: "op-campo" }, "Seu bilhete", ta, cont),
    etapaFixa ? el("p", { class: "op-etapa" }, "Etapa: ", el("b", {}, etapaFixa)) :
      el("label", { class: "op-campo curto" }, "Você estuda no",
        el("select", { name: "etapa", required: true }, el("option", { value: "" }, "Escolha…"), ...(cfg.etapas || []).map(t => el("option", { value: t }, t)))),
    semConta ? el("label", { class: "op-campo curto" }, "Código da escola",
      el("input", { name: "codigo", required: true, maxlength: "40", autocomplete: "off", autocapitalize: "none", spellcheck: "false", placeholder: "Peça à direção ou ao professor" })) : null,
    el("label", { class: "op-check" }, el("input", { type: "checkbox", name: "anonimo" }), el("span", {}, `Não mostrar meu nome (aparece "Aluno(a)" em vez de ${nome || "seu primeiro nome"})`)),
    el("label", { class: "op-check" }, el("input", { type: "checkbox", name: "aceite" }), el("span", {}, "Autorizo que este bilhete, com meu primeiro nome e minha etapa, apareça no mural depois de aprovado pela direção.")),
    el("button", { class: "btn ouro", type: "submit" }, "Pendurar no varal"),
    erro
  );
  trocar(cabecalhoConta(), form);
}

/* bilhete voando até o varal */
function confeteBilhete() {
  if (calmo()) return;
  const v = $("varal").getBoundingClientRect(), c = caixa.getBoundingClientRect();
  const p = el("span", { class: "bilhete-voa", "aria-hidden": "true" });
  document.body.append(p);
  p.animate([
    { transform: `translate(${c.left + c.width / 2}px, ${c.top + 40}px) rotate(0) scale(1)`, opacity: 1 },
    { transform: `translate(${v.left + v.width / 2}px, ${v.top + 30}px) rotate(-14deg) scale(.6)`, opacity: .2 }
  ], { duration: 1100, easing: "cubic-bezier(.5,0,.2,1)" }).onfinish = () => p.remove();
}

/* ---------- ligar tudo ---------- */
async function aoEntrar(u) {
  if (enviando) { usuario = u; return; }
  if (u && u.anonimo && usuario && usuario.uid === u.uid) return;
  usuario = u; extra = null;
  if (!u) return telaFormulario();
  trocar(aviso("Carregando…"));
  try {
    if (u.anonimo) { /* aluno sem conta: só confere se já mandou um bilhete */ }
    else if (contaDaEscola(u.email)) {
      extra = await api.contaEscola(u.uid);
      if (!extra) { trocar(aviso("Esta conta foi desativada pela direção.", "erro")); return api.sair(); }
    } else if (!dominioOk(u.email)) return telaContaErrada();
    const minha = await api.minhaOpiniao(u.uid);
    minha ? telaStatus(minha) : telaFormulario();
  } catch (e) { trocar(aviso(erroAmigavel(e), "erro")); }
}

function semConexao() {
  vazio.hidden = false;
  vazio.textContent = "O mural abre no site completo da escola.";
  trocar(el("div", { class: "op-entrar" },
    el("h3", {}, "Escreva o seu bilhete"),
    el("p", {}, "Este endereço não permite conectar ao mural. Abra o site completo para ler os bilhetes e escrever o seu."),
    el("a", { class: "btn verde", href: cfg.siteCompleto, target: "_blank", rel: "noopener" }, "Abrir o mural ↗")));
}

async function iniciar() {
  if (!caixa) return;
  if (!cfg.firebase && !window.__opinioesFake) {
    vazio.textContent = "Em breve, os bilhetes dos alunos aparecem aqui.";
    trocar(el("div", { class: "op-entrar" }, el("h3", {}, "Mural em preparação"),
      el("p", {}, "A escola está preparando o mural. Logo você poderá entrar com a sua conta da escola e escrever o seu bilhete.")));
    return;
  }
  try { api = await conectar(cfg); }
  catch { return semConexao(); }
  api.ouvirMural(desenharMural, () => { vazio.hidden = false; vazio.textContent = "Não foi possível carregar o mural agora."; });
  api.aoMudarUsuario(aoEntrar);
}

/* só conecta quando a seção chega perto da tela, para não pesar a abertura do site */
const sec = $("opinioes");
if (sec && "IntersectionObserver" in window) {
  const ob = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { ob.disconnect(); iniciar(); } }, { rootMargin: "600px 0px" });
  ob.observe(sec);
} else iniciar();
