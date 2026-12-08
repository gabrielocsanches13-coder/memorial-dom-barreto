/*
  CONFIGURAÇÃO DO MURAL DE OPINIÕES
  ---------------------------------
  Este é o único arquivo que precisa ser editado para ligar o mural.
  Siga o guia ferramentas/OPINIOES-COMO-ATIVAR.md.

  1. Cole em "firebase" o objeto firebaseConfig que o Firebase mostra
     ao registrar o app da Web (apiKey, authDomain, projectId...).
     Essas chaves NÃO são senhas: o Firebase foi feito para elas ficarem no site.
     A proteção dos dados está nas regras (ferramentas/firestore.rules).
  2. Se "firebase" voltar a ser null, o site mostra o mural como "em breve".
*/
window.OPINIOES_CONFIG = {
  firebase: {
    apiKey: "AIzaSyATV43_gcmuKfkERMGVnicBrlHJNcnalqY",
    authDomain: "mural-dom-barreto.firebaseapp.com",
    projectId: "mural-dom-barreto",
    storageBucket: "mural-dom-barreto.firebasestorage.app",
    messagingSenderId: "624748832720",
    appId: "1:624748832720:web:999c9868dd3ea74f87bbd5"
  },

  // App Check (proteção contra robôs): cole aqui o "ID da chave" do reCAPTCHA.
  // Deixe "" para desligar. Veja ferramentas/OPINIOES-COMO-ATIVAR.md, parte "Proteção extra".
  appCheckChave: "6Le7x0IuAAAAADAwRBj7YMIDFxOr39N8aRZcA02x",

  // Só contas Google de aluno da rede estadual de SP podem escrever
  dominioAlunos: "al.educacao.sp.gov.br",

  // Plano B: contas com usuário e senha criadas pela direção no painel.
  // Não é um e-mail de verdade, é só o "sobrenome" interno dessas contas.
  dominioContasEscola: "contas.dombarreto.escola",

  // Etapas oferecidas pela escola (Censo Escolar, via QEdu)
  etapas: ["Ensino Fundamental", "Ensino Médio", "EJA"],

  minCaracteres: 20,
  maxCaracteres: 500,

  // Endereço do site completo (usado quando o mural é aberto por um link que bloqueia conexões)
  siteCompleto: "https://gabrielocsanches13-coder.github.io/memorial-dom-barreto/#opinioes"
};
