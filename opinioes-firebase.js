/*
  PONTE COM O FIREBASE (usada pelo mural e pelo painel da direção)
  -----------------------------------------------------------------
  Todo o acesso ao Firebase passa por aqui. O resto do código só chama
  as funções do objeto que conectar() devolve, por exemplo api.enviarOpiniao().
  Nos testes automáticos, window.__opinioesFake substitui o Firebase.
*/
const VERSAO = "13.4.0";
const CDN = `https://www.gstatic.com/firebasejs/${VERSAO}/`;

const hora = x => (x && typeof x.toDate === "function") ? x.toDate() : (x ? new Date(x) : null);
const comId = d => ({ id: d.id, ...d.data() });

export function emailDaConta(usuario, cfg) {
  return `${String(usuario).trim().toLowerCase()}@${cfg.dominioContasEscola}`;
}

export async function conectar(cfg) {
  if (window.__opinioesFake) return window.__opinioesFake;

  const [fbApp, fbAuth, fs] = await Promise.all([
    import(CDN + "firebase-app.js"),
    import(CDN + "firebase-auth.js"),
    import(CDN + "firebase-firestore.js")
  ]);

  const app = fbApp.initializeApp(cfg.firebase);

  // App Check: prova para o Firebase que o pedido veio do site de verdade, e não de um robô.
  // Só liga quando houver uma chave em opinioes-config.js (appCheckChave).
  if (cfg.appCheckChave) {
    try {
      if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) self.FIREBASE_APPCHECK_DEBUG_TOKEN = true; // testes no Live Server
      const ac = await import(CDN + "firebase-app-check.js");
      ac.initializeAppCheck(app, { provider: new ac.ReCaptchaEnterpriseProvider(cfg.appCheckChave), isTokenAutoRefreshEnabled: true });
    } catch (e) { console.warn("App Check não iniciou:", e); }
  }
  const auth = fbAuth.getAuth(app);
  auth.languageCode = "pt";
  const db = fs.getFirestore(app);
  const ref = (...c) => fs.doc(db, ...c);

  return {
    hora,

    /* ---------- conta ---------- */
    aoMudarUsuario: cb => fbAuth.onAuthStateChanged(auth, u => cb(u ? {
      uid: u.uid, email: u.email || "", nome: u.displayName || "", verificado: !!u.emailVerified, anonimo: !!u.isAnonymous
    } : null)),
    entrarGoogle: (dominio) => {
      const p = new fbAuth.GoogleAuthProvider();
      // Pede só o básico do login (nome e e-mail). "hd" já sugere as contas da escola.
      const extra = { prompt: "select_account" };
      if (dominio) extra.hd = dominio;
      p.setCustomParameters(extra);
      return fbAuth.signInWithPopup(auth, p);
    },
    entrarSenha: (usuario, senha) => fbAuth.signInWithEmailAndPassword(auth, emailDaConta(usuario, cfg), senha),
    entrarAnonimo: () => fbAuth.signInAnonymously(auth),
    sair: () => fbAuth.signOut(auth),

    /* ---------- mural (alunos) ---------- */
    ouvirMural: (cb, erro) => fs.onSnapshot(
      fs.query(fs.collection(db, "opinioes"), fs.where("status", "==", "aprovada"), fs.limit(200)),
      s => cb(s.docs.map(comId)), erro),
    minhaOpiniao: async uid => { const d = await fs.getDoc(ref("opinioes", uid)); return d.exists() ? comId(d) : null; },
    contaEscola: async uid => { const d = await fs.getDoc(ref("alunos", uid)); return d.exists() ? d.data() : null; },
    enviarOpiniao: (uid, publico, privado) => {
      const lote = fs.writeBatch(db);
      lote.set(ref("opinioes", uid), { ...publico, status: "pendente", criadoEm: fs.serverTimestamp() });
      lote.set(ref("contatos", uid), { ...privado, criadoEm: fs.serverTimestamp() });
      return lote.commit();
    },
    apagarMinha: async uid => {
      const lote = fs.writeBatch(db);
      lote.delete(ref("opinioes", uid));
      lote.delete(ref("contatos", uid));
      return lote.commit();
    },

    /* ---------- painel (direção) ---------- */
    souAdmin: async email => { try { return (await fs.getDoc(ref("admins", email))).exists(); } catch { return false; } },
    ouvirTodas: (cb, erro) => fs.onSnapshot(fs.collection(db, "opinioes"), s => cb(s.docs.map(comId)), erro),
    contatos: async () => Object.fromEntries((await fs.getDocs(fs.collection(db, "contatos"))).docs.map(d => [d.id, d.data()])),
    revisar: (id, status, email) => fs.updateDoc(ref("opinioes", id), status === "aprovada"
      ? { status, aprovadaEm: fs.serverTimestamp(), revisadoPor: email }
      : { status, revisadoPor: email }),
    excluir: async id => {
      const lote = fs.writeBatch(db);
      lote.delete(ref("opinioes", id));
      lote.delete(ref("contatos", id));
      return lote.commit();
    },
    admins: async () => (await fs.getDocs(fs.collection(db, "admins"))).docs.map(d => d.id),
    adicionarAdmin: email => fs.setDoc(ref("admins", email.trim().toLowerCase()), { desde: fs.serverTimestamp() }),
    removerAdmin: email => fs.deleteDoc(ref("admins", email)),
    contasEscola: async () => (await fs.getDocs(fs.collection(db, "alunos"))).docs.map(comId),

    /* Cria uma conta de usuário e senha (plano B) sem tirar a direção do painel:
       usa uma segunda "instância" do Firebase só para o cadastro. */
    criarContaEscola: async (usuario, senha, dados) => {
      const nome = "cadastro-" + Date.now() + Math.random().toString(36).slice(2, 6);
      const app2 = fbApp.initializeApp(cfg.firebase, nome);
      const auth2 = fbAuth.getAuth(app2);
      try {
        const cred = await fbAuth.createUserWithEmailAndPassword(auth2, emailDaConta(usuario, cfg), senha);
        await fs.setDoc(ref("alunos", cred.user.uid), { ...dados, usuario, criadoEm: fs.serverTimestamp() });
        return cred.user.uid;
      } finally {
        await fbAuth.signOut(auth2).catch(() => {});
        await fbApp.deleteApp(app2).catch(() => {});
      }
    },
    removerContaEscola: uid => fs.deleteDoc(ref("alunos", uid)),

    /* Código da escola (alunos sem conta). Só a direção lê e troca. */
    lerCodigo: async () => { const d = await fs.getDoc(ref("config", "mural")); return d.exists() ? (d.data().codigo || "") : ""; },
    salvarCodigo: (codigo, email) => fs.setDoc(ref("config", "mural"), { codigo: String(codigo).trim(), trocadoPor: email || "", trocadoEm: fs.serverTimestamp() })
  };
}

/* Mensagens de erro do Firebase em português simples */
export function erroAmigavel(e) {
  const c = (e && e.code) || "";
  if (c.includes("popup-closed") || c.includes("cancelled-popup")) return "A janela de login foi fechada antes de terminar.";
  if (c.includes("popup-blocked")) return "O navegador bloqueou a janela de login. Permita pop-ups para este site e tente de novo.";
  if (c.includes("unauthorized-domain")) return "Este endereço ainda não foi autorizado no Firebase (veja o guia de ativação).";
  if (c.includes("invalid-credential") || c.includes("wrong-password") || c.includes("user-not-found") || c.includes("invalid-email")) return "Usuário ou senha incorretos.";
  if (c.includes("too-many-requests")) return "Muitas tentativas seguidas. Espere alguns minutos e tente de novo.";
  if (c.includes("network")) return "Sem conexão com a internet. Verifique e tente de novo.";
  if (c.includes("permission-denied")) return "Sem permissão para isso. Confira se entrou com a conta da escola.";
  if (c.includes("email-already-in-use")) return "Esse usuário já existe.";
  if (c.includes("admin-restricted") || c.includes("access_denied") || c.includes("org_internal")) return "A conta da escola bloqueou o acesso a este site. Use o usuário e a senha fornecidos pela direção.";
  return "Algo deu errado. Tente de novo em instantes.";
}

/* Filtro automático de palavrões.
   PROIBIDAS: o aluno não consegue enviar. ATENCAO: o painel destaca para a direção olhar com cuidado. */
const PROIBIDAS = ["porra","caralho","merda","bosta","puta","puto","putaria","fdp","vsf","pqp","tnc","cu","buceta","cacete","foder","foda","fodase","fuder","arrombado","arrombada","viado","otario","otaria","vagabundo","vagabunda","corno","piranha","babaca","escroto","escrota","desgraca","desgracado","desgracada","cuzao","krl","prr","vtnc"];
const ATENCAO = ["lixo","burro","burra","idiota","imbecil","odeio","horrivel","pessimo","pessima","nojo","nojento","nojenta","chato","chata","ruim"];

function normalizar(t) {
  return String(t).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[@4]/g, "a").replace(/3/g, "e").replace(/[1!]/g, "i").replace(/0/g, "o").replace(/[5$]/g, "s")
    .replace(/(.)\1{2,}/g, "$1");
}
const achar = (t, lista) => {
  const n = " " + normalizar(t).replace(/[^a-z]+/g, " ") + " ";
  return lista.filter(p => n.includes(" " + p + " "));
};
export const palavrasProibidas = t => achar(t, PROIBIDAS);
export const palavrasAtencao = t => achar(t, ATENCAO);
