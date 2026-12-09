/*
  INTERAÇÕES DO SITE · EE DOM BARRETO
  JavaScript puro, sem bibliotecas.

  Como este arquivo está organizado:
  1. Dados: os acontecimentos da linha do tempo (marcos), o acervo e as fontes.
     Para corrigir ou acrescentar uma informação, basta editar essas listas.
  2. Renderização: transforma os dados em HTML na página.
  3. Efeitos: abertura, textos que aparecem ao rolar, odômetro, máscara que
     revela a fachada, foto que se monta em tiras, texto que se preenche.
  4. Estante 3D da linha do tempo e a ficha em forma de livro.
  5. Ciclo da seda, glossário e quiz.
  6. Efeitos inspirados em GSAP, Aceternity, 21st.dev, Uiverse, Magic UI,
     Hover.css, LottieFiles, Animista, Awwwards e Codrops
     (recriados do zero em JS puro): títulos letra por letra, luz nos cartões,
     lâmpada do patrono e botão de voltar ao topo.
  8. Inspirados no site do Lando Norris: curvas topográficas de fundo,
     manifesto com rabisco e acervo em álbum de recortes.
  9. Audioguia (leitura em voz alta) e indicação "Você está em".
  10. Animações de seda: fio que segue o mouse e fitas entre as seções.
  7. Cursor, ilustração 3D da abertura e fundo de seda (WebGL).

  Tudo fica dentro de um bloco { } para as variáveis não "vazarem" para fora.
  Quem ativa "reduzir movimento" no sistema vê o site sem animações (const reduzir).
*/
{
  /* ===== Dados ===== */
  const marcos = [
    {"ano": "1920", "titulo": "Dom Barreto, bispo", "tag": "Dom Barreto", "texto": "O patrono da escola assume a diocese de Campinas.", "detalhe": "Dom Francisco de Campos Barreto, que dá nome à escola, foi nomeado bispo de Campinas em 30 de julho de 1920 e tomou posse em 14 de novembro. A vida dele está contada na seção do patrono.", "fonte": "Catholic-Hierarchy", "url": "https://catholic-hierarchy.org/bishop/bcambar.html"},
    {"ano": "1923", "titulo": "Chega a seda", "tag": "Fábrica", "texto": "A Indústria de Seda Nacional inaugura seus prédios.", "detalhe": "Em 22 de maio de 1923, a S/A Indústrias de Seda Nacional, subsidiária da Tecelagem de Seda Ítalo-Brasileira, inaugurou seus edifícios em Campinas. Tinha setores agrícola, de fiação, torção e tecelagem, máquinas italianas e cerca de mil operários.", "fonte": "CONDEPACC, Ata nº 387, 2010", "url": "https://portal-adm.campinas.sp.gov.br/sites/default/files/secretarias/arquivos-avulsos/139/2023/12/08-200014/ata_condepacc_2010_00387.pdf"},
    {"ano": "1925", "titulo": "Nasce a escola", "tag": "Escola", "texto": "Começa a história da Dom Barreto.", "detalhe": "Em 22 de agosto de 1984, a escola comemorou 59 anos, o que situa sua fundação em 1925. Um estudo da historiadora Rosa Fátima de Souza lista o Grupo Escolar Dom Barreto, de 1925, entre os sete primeiros grupos escolares de Campinas. Em 1984, o Correio Popular contou que o prédio da escola na Avenida da Saudade, 543, serviu gerações de estudantes por 52 anos.", "fonte": "Souza, R. F. Fotografias escolares (Educar, 2001)", "url": "https://core.ac.uk/download/328061875.pdf"},
    {"ano": "1935", "titulo": "Era Matarazzo", "tag": "Fábrica", "texto": "O grupo Matarazzo compra a fábrica.", "detalhe": "As Indústrias Reunidas Francisco Matarazzo compraram as edificações da fábrica de seda da atual Avenida General Carneiro.", "fonte": "CONDEPACC, Ata nº 387, 2010", "url": "https://portal-adm.campinas.sp.gov.br/sites/default/files/secretarias/arquivos-avulsos/139/2023/12/08-200014/ata_condepacc_2010_00387.pdf"},
    {"ano": "1942", "titulo": "Seda Brasileira", "tag": "Fábrica", "texto": "Nova empresa, três unidades.", "detalhe": "A empresa passou a se chamar S/A Tecelagem de Seda Brasileira. Foi a primeira fábrica do grupo Matarazzo dividida em três unidades: Campinas, Rio Claro e Ribeirão Preto.", "fonte": "CONDEPACC, Ata nº 387, 2010", "url": "https://portal-adm.campinas.sp.gov.br/sites/default/files/secretarias/arquivos-avulsos/139/2023/12/08-200014/ata_condepacc_2010_00387.pdf"},
    {"ano": "Anos 1970", "titulo": "Fim da sericicultura", "tag": "Prédio", "texto": "Acaba a criação do bicho-da-seda.", "detalhe": "O setor de sericicultura, a criação do bicho-da-seda, funcionou no prédio da atual escola até meados da década de 1970.", "fonte": "Correio Popular, 28 set. 1982", "url": "https://memoriae-nuvem.cmu.unicamp.br/uploads/r/centro-de-memoria-unicamp/a/5/4/a542734fd47c9f295f6b9440f5d108e80a39b389e41b95691c6a422a65b06a40/33cbecdc-95df-49d4-a366-7e7008e8e1b0-JFT_8.7.1.9.2.pdf"},
    {"ano": "1982", "titulo": "Restauro pela Conesp", "tag": "Escola", "texto": "O prédio da seda vira escola.", "detalhe": "Depois de mais de três anos de mobilização de pais, professores, vereadores e jornalistas, a Conesp, companhia estadual de obras escolares, restaurou o antigo prédio da Sericicultura para os cerca de 1.100 alunos. Foram mantidos paredes, colunas, tijolos aparentes, ladrilhos e tacos, e a fachada ganhou a inscrição “Escola Dom Barreto”.", "fonte": "Correio Popular, 28 set. 1982", "url": "https://memoriae-nuvem.cmu.unicamp.br/uploads/r/centro-de-memoria-unicamp/a/5/4/a542734fd47c9f295f6b9440f5d108e80a39b389e41b95691c6a422a65b06a40/33cbecdc-95df-49d4-a366-7e7008e8e1b0-JFT_8.7.1.9.2.pdf"},
    {"ano": "1984", "titulo": "Adeus, Av. da Saudade", "tag": "Escola", "texto": "O antigo prédio é demolido.", "detalhe": "Em 24 de agosto de 1984, dois dias depois de a escola comemorar 59 anos, começou a demolição do antigo prédio da Avenida da Saudade, 543. A família Gagliardi, herdeira do imóvel, pretendia vender o terreno.", "fonte": "Correio Popular, 24 ago. 1984", "url": "https://www.atom.cmu.unicamp.br/uploads/r/centro-de-memoria-unicamp/a/5/7/a57da6a5bb25cefefcf5b26d4a7132a18ef006fc7484ff9c7c5a8a7f44ffec11/ab3b488e-e441-420a-ae73-5f2dccce7068-JFT_8.7.1.9.3.pdf"},
    {"ano": "2010", "titulo": "Patrimônio de Campinas", "tag": "Patrimônio", "texto": "O prédio é tombado.", "detalhe": "Em 12 de agosto de 2010, o CONDEPACC aprovou por unanimidade o tombamento do antigo Instituto de Sericultura, atual Escola Estadual Dom Barreto, no processo nº 006/09. Ficaram protegidos fachadas, interiores, coberturas, o entorno e as amoreiras.", "fonte": "CONDEPACC, Ata nº 387, 2010", "url": "https://portal-adm.campinas.sp.gov.br/sites/default/files/secretarias/arquivos-avulsos/139/2023/12/08-200014/ata_condepacc_2010_00387.pdf"},
    {"ano": "2018", "titulo": "Cuidar do prédio", "tag": "Patrimônio", "texto": "Pedido de recuperação estrutural.", "detalhe": "Em outubro de 2018, o CONDEPACC analisou um pedido de autorização para a recuperação estrutural da escola, necessário por se tratar de um imóvel tombado.", "fonte": "Diário Oficial de Campinas, 23 out. 2018", "url": "https://portal-adm.campinas.sp.gov.br/sites/default/files/publicacoes-dom/dom/634256980.pdf"},
    {"ano": "2025", "titulo": "Cem anos", "tag": "Escola", "texto": "A escola completa um século.", "detalhe": "Em 2025, a Dom Barreto completou cem anos desde a fundação, em 1925. Ela segue funcionando no prédio da antiga fábrica de seda, hoje protegido como patrimônio de Campinas.", "fonte": "Correio Popular, 24 ago. 1984", "url": "https://www.atom.cmu.unicamp.br/uploads/r/centro-de-memoria-unicamp/a/5/7/a57da6a5bb25cefefcf5b26d4a7132a18ef006fc7484ff9c7c5a8a7f44ffec11/ab3b488e-e441-420a-ae73-5f2dccce7068-JFT_8.7.1.9.3.pdf"}
  ];

  const acervo = [
    { tipo: "recorte", fonte: "Correio Popular · 28 set. 1982", titulo: "Escola Dom Barreto ganhará novo prédio", texto: "Reportagem sobre a restauração do antigo prédio da Sericicultura e a luta de três anos por um espaço digno.", url: "https://memoriae-nuvem.cmu.unicamp.br/uploads/r/centro-de-memoria-unicamp/a/5/4/a542734fd47c9f295f6b9440f5d108e80a39b389e41b95691c6a422a65b06a40/33cbecdc-95df-49d4-a366-7e7008e8e1b0-JFT_8.7.1.9.2.pdf", r: "-1.5deg" , lugar: "Campinas, 1982", x: "0%", y: "40px", w: "330px", vel: .08 },
    { tipo: "recorte", fonte: "Correio Popular · 24 ago. 1984", titulo: "Antigo prédio da D. Barreto começa a ser demolido", texto: "O fim do antigo prédio da escola, na Avenida da Saudade, dois dias após o aniversário de 59 anos.", url: "https://www.atom.cmu.unicamp.br/uploads/r/centro-de-memoria-unicamp/a/5/7/a57da6a5bb25cefefcf5b26d4a7132a18ef006fc7484ff9c7c5a8a7f44ffec11/ab3b488e-e441-420a-ae73-5f2dccce7068-JFT_8.7.1.9.3.pdf", r: "1.2deg" , lugar: "Av. da Saudade, 1984", x: "66%", y: "110px", w: "340px", vel: .14 },
    { tipo: "recorte", fonte: "CONDEPACC · Ata nº 387 · 2010", titulo: "Tombamento do Instituto de Sericultura", texto: "A ata registra a história da fábrica de seda e a lista do que deve ser preservado no prédio da escola.", url: "https://portal-adm.campinas.sp.gov.br/sites/default/files/secretarias/arquivos-avulsos/139/2023/12/08-200014/ata_condepacc_2010_00387.pdf", r: "-0.8deg" , lugar: "Campinas, 2010", x: "6%", y: "600px", w: "340px", vel: -.06 },
    { tipo: "recorte", fonte: "Centro de Memória · Unicamp", titulo: "Dossiê 9: Escola Estadual Dom Barreto", texto: "A pasta completa do acervo de João Falchi Trinca, com os recortes sobre a escola.", url: "https://memoriae-nuvem.cmu.unicamp.br/index.php/escola-estadual-dom-barreto", r: "1.6deg" , lugar: "Unicamp, arquivo", x: "58%", y: "640px", w: "350px", vel: .05 },
    { tipo: "foto", album: true, img: "foto-antiga.jpg", titulo: "O prédio antigo", texto: "Um grupo reunido na escadaria do antigo prédio da escola, na Avenida da Saudade." , lugar: "Av. da Saudade", x: "35%", y: "0px", w: "300px", vel: -.05 },
    { tipo: "recorte", fonte: "Correio Popular · 5 jul. 1975", titulo: "Há 40 anos era fundado o Instituto de Sericicultura", texto: "Reportagem sobre os 40 anos do Instituto de Sericicultura, com uma foto da sede da época.", url: "https://atom.cmu.unicamp.br/uploads/r/centro-de-memoria-unicamp/3/a/5/3a5ea73aff667a20a627acd210e0e01f2c8d0a92a7ff907a6dd1ae598d93b9d7/1ffb5834-9faf-4c48-a26d-a19da71a06e9-JFT_8.6.1.14.pdf", r: "-1.2deg", lugar: "Campinas, 1975", x: "3%", y: "1060px", w: "330px", vel: .1 },
    { tipo: "foto", album: true, img: "seda-nacional.jpg", titulo: "A Indústria de Seda Nacional", texto: "Vista da fábrica, com a chaminé ao fundo.", credito: "Foto: Aristides Pedro da Silva (Foto V8) · Centro de Memória-Unicamp · CC BY-SA 4.0", pagina: "https://commons.wikimedia.org/wiki/File:Ind%C3%BAstria_de_Seda_Nacional,_Centro_de_Mem%C3%B3ria_-_Unicamp_(APS_1.1.0363).jpg", lugar: "A fábrica de seda", x: "46%", y: "1030px", w: "440px", vel: -.04 },
    { tipo: "foto", img: "fachada.jpg", titulo: "A fachada de hoje", texto: "Tijolos aparentes, janelas originais e a inscrição EE Dom Barreto." }
  ];

  const refs = [
    ["SÃO PAULO (Estado). Secretaria da Educação. Transparência Educação: Escola Dom Barreto (CIE 18797). Endereço, telefone e e-mail.", "https://transparencia.educacao.sp.gov.br/Home/DetalhesEscola?codesc=18797"],
    ["FACULDADE DE EDUCAÇÃO-UNICAMP. Listagem de escolas de Campinas (2025). Telefones da EE Dom Barreto.", "https://portal.fe.unicamp.br/wp-content/uploads/sites/66/2025/04/Listagem20escolas20Campinas.pdf"],
    ["ESCOLA Dom Barreto ganhará novo prédio. Correio Popular, Campinas, 28 set. 1982. Acervo Centro de Memória-Unicamp.", acervo[0].url],
    ["ANTIGO prédio da D. Barreto começa a ser demolido. Correio Popular, Campinas, 24 ago. 1984. Acervo Centro de Memória-Unicamp.", acervo[1].url],
    ["CENTRO DE MEMÓRIA-UNICAMP. Dossiê 9: Escola Estadual Dom Barreto. Fundo João Falchi Trinca.", acervo[3].url],
    ["HÁ 40 anos era fundado o Instituto de Sericicultura. Correio Popular, Campinas, 5 jul. 1975. Acervo Centro de Memória-Unicamp.", acervo[5].url],
    ["SILVA, Aristides Pedro da (Foto V8). Indústria de Seda Nacional. Negativo fotográfico. Centro de Memória-Unicamp, APS 1.1.0363. Licença CC BY-SA 4.0, via Wikimedia Commons.", "https://commons.wikimedia.org/wiki/File:Ind%C3%BAstria_de_Seda_Nacional,_Centro_de_Mem%C3%B3ria_-_Unicamp_(APS_1.1.0363).jpg"],
    ["ENIOPRADO. Estátua de Dom Barreto. Fotografia, 2010. Licença CC BY-SA 3.0, via Wikimedia Commons.", "https://commons.wikimedia.org/wiki/File:Est%C3%A1tua_de_Dom_Barreto_-_panoramio.jpg"],
    ["CONDEPACC. Ata nº 387, reunião ordinária de 12 ago. 2010. Processo de tombamento nº 006/09. Prefeitura Municipal de Campinas.", acervo[2].url],
    ["PREFEITURA MUNICIPAL DE CAMPINAS. Fábricas: patrimônio cultural campineiro. Folheto, 2015.", "https://portal-adm.campinas.sp.gov.br/sites/default/files/secretarias/arquivos-avulsos/139/2023/12/10-204809/Folheto%20Ficc%202015%20-%20livro_fabrica.pdf"],
    ["DIÁRIO OFICIAL DO MUNICÍPIO DE CAMPINAS, 23 out. 2018. Atas do CONDEPACC.", "https://portal-adm.campinas.sp.gov.br/sites/default/files/publicacoes-dom/dom/634256980.pdf"],
    ["SOUZA, Rosa Fátima de. Fotografias escolares: a leitura de imagens na história da escola primária. Educar, Curitiba, n. 18, p. 75-101, 2001.", "https://core.ac.uk/download/328061875.pdf"],
    ["CAMPINAS. Lei nº 5.885, de 17 de dezembro de 1987, que cria o CONDEPACC (citada em estudo publicado na Redalyc).", "https://www.redalyc.org/pdf/3517/351732214007.pdf"],
    ["AGÊNCIA FAPESP. Fungicida prejudica a produção de seda. 14 maio 2018.", "https://agencia.fapesp.br/27790"],
    ["QEDU. Escola Estadual Dom Barreto. Dados do Censo Escolar 2025, Inep.", "https://qedu.org.br/escola/35018797-dom-barreto"],
    ["REVISTA NOTÍCIA BIBLIOGRÁFICA E HISTÓRICA. PUC-Campinas. Biografia de Dom Francisco de Campos Barreto.", "https://periodicos.puc-campinas.edu.br/noticiabibliohist/article/download/18114/14117/67829"],
    ["REVISTA NOTÍCIA BIBLIOGRÁFICA E HISTÓRICA. PUC-Campinas. Sobre a reforma da Catedral em 1923.", "https://periodicos.puc-campinas.edu.br/noticiabibliohist/article/download/16657/12919/60226"],
    ["CATHOLIC-HIERARCHY. Bishop Francisco de Campos Barreto.", "https://catholic-hierarchy.org/bishop/bcambar.html"],
    ["CENTRO DE MEMÓRIA-UNICAMP. Centenário de nascimento de Dom Barreto (recorte).", "https://atom.cmu.unicamp.br/uploads/r/centro-de-memoria-unicamp/4/3/e/43ee88e858947de4c5d97cc3d76cb2ac68857ea37e8d857c431a742d2226d92f/75ea309d-6317-4f1a-a5c4-876b55bdf892-CMP_2.1.6.123.pdf"],
    ["CENTRO DE MEMÓRIA-UNICAMP. Vigas mestras do ensino superior em Campinas (recorte).", "https://atom.cmu.unicamp.br/uploads/r/centro-de-memoria-unicamp/2/d/6/2d6bdec48244a425cf70525a14e4db07c94a242ac853b9a9a61c318b6135e914/20fc679c-1543-4f0b-b372-fa83539b45e1-JFT_8.7.9.1.05.pdf"],
    ["WIKIPEDIA. Franciscus de Campos Barreto (bispo de Pelotas em 1911).", "https://en.wikipedia.org/wiki/Franciscus_de_Campos_Barreto"]
  ];

  const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ===== Quando o site roda em um lugar que bloqueia conteúdo de fora =====
     (por exemplo, no link de compartilhamento): fotos externas e o mapa do
     Google viram um cartão com link, em vez de deixar um buraco na página. */
  const cartaoExterno = (el, titulo, url, rotulo) => {
    if (!el || el.dataset.trocado) return;
    el.dataset.trocado = "1";
    const c = document.createElement("a");
    c.className = "externo-cartao"; c.href = url; c.target = "_blank"; c.rel = "noopener";
    c.innerHTML = `<span class="externo-ico" aria-hidden="true">↗</span><b></b><small></small>`;
    c.querySelector("b").textContent = titulo;
    c.querySelector("small").textContent = rotulo;
    el.replaceWith(c);
  };
  const trocarImagem = img => {
    const pagina = img.closest(".estatua") ? "https://commons.wikimedia.org/wiki/File:Est%C3%A1tua_de_Dom_Barreto_-_panoramio.jpg"
      : "https://commons.wikimedia.org/wiki/File:Ind%C3%BAstria_de_Seda_Nacional,_Centro_de_Mem%C3%B3ria_-_Unicamp_(APS_1.1.0363).jpg";
    cartaoExterno(img, img.alt || "Foto", pagina, "Ver a foto no Wikimedia Commons");
  };
  const trocarMapa = fr => cartaoExterno(fr, "Av. General Carneiro, 120 · Campinas", "https://www.google.com/maps?q=Av.+General+Carneiro,+120,+Ponte+Preta,+Campinas,+SP", "Abrir o mapa no Google Maps");
  addEventListener("securitypolicyviolation", e => {
    const u = e.blockedURI || "";
    if (u.includes("wikimedia")) document.querySelectorAll('img[src*="wikimedia"]').forEach(i => { if (!i.naturalWidth) trocarImagem(i); });
    if (u.includes("google.com") && e.effectiveDirective.startsWith("frame")) document.querySelectorAll('iframe[src*="google.com/maps"]').forEach(trocarMapa);
  });
  const vigiarImagensExternas = () => document.querySelectorAll('img[src^="https://"]').forEach(i => {
    if (i.complete && !i.naturalWidth && i.currentSrc) trocarImagem(i);
    else i.addEventListener("error", () => trocarImagem(i), { once: true });
  });
  vigiarImagensExternas();
  const calmo = () => document.documentElement.classList.contains("calmo");
  let iniciarSedaGlobal = null;

  /* "Você está em": mostra no cabeçalho o nome da seção atual */
  let localAtual = "";
  function mostrarLocal(id) {
    if (id === localAtual) return;
    localAtual = id;
    const sec = id && document.getElementById(id);
    const rotulo = sec ? (sec.querySelector(".sobre")?.firstChild?.textContent || "").replace(/[·].*/, "").trim() : "";
    const nomes = { inicio: "Início", revela: "A fachada" };
    const el = document.getElementById("localNome");
    if (el) el.textContent = nomes[id] || rotulo || "Início";
  }

  /* ===== Renderização ===== */
  const galeria = document.getElementById("galeria");
  /* Acervo em forma de álbum de recortes: no computador os itens ficam espalhados
     e se movem em velocidades diferentes; no celular viram um carrossel. */
  const posAlbum = a => `--x:${a.x};--y:${a.y};--w:${a.w};--r:${a.r || "0deg"}`;
  galeria.innerHTML = acervo.filter(a => a.tipo === "recorte" || a.album).map(a => a.tipo === "foto" ? `
    <figure class="foto-card item-album" data-vel="${a.vel}" style="${posAlbum(a)}"><span class="album-lugar">${a.lugar}</span>${a.img ? `<div class="foto-moldura"><img src="${a.img}" alt="${a.titulo}" loading="lazy"><i class="cf cf1"></i><i class="cf cf2"></i><i class="cf cf3"></i><i class="cf cf4"></i><span class="lupa" aria-hidden="true"></span></div>` : `<a class="externo-cartao" href="${a.pagina}" target="_blank" rel="noopener"><span class="externo-ico" aria-hidden="true">↗</span><b>${a.titulo}</b><small>Ver a foto no Wikimedia Commons</small></a>`}<figcaption><b>${a.titulo}</b><p>${a.texto}</p>${a.credito ? `<small class="credito">${a.credito}</small>` : ""}</figcaption></figure>` : `
    <a class="recorte item-album" data-vel="${a.vel}" href="${a.url}" target="_blank" rel="noopener" style="${posAlbum(a)}">
      <div class="papel">
        <span class="album-lugar">${a.lugar}</span>
        <small>${a.fonte}</small>
        <h3>${a.titulo}</h3>
        <p>${a.texto}</p>
        <span>Abrir documento ↗</span>
        <b class="carimbo-arq" aria-hidden="true">${/campinas\.sp\.gov/.test(a.url) ? "CONDEPACC" : "ACERVO CMU"}<em>Campinas</em></b>
      </div>
    </a>`).join("") + `<p class="album-nota" aria-hidden="true">o arquivo da escola</p>`;

  document.getElementById("refs").insertAdjacentHTML("beforeend", refs.map(([t, u], i) =>
    `<a class="fonte-card" href="${u}" target="_blank" rel="noopener"><span class="fonte-n">${String(i + 1).padStart(2, "0")}</span><span class="fonte-t">${t}</span><span class="fonte-ir">Acessar ↗</span></a>`).join(""));

  /* ===== Título em linhas ===== */
  const titulo = document.querySelector(".split");
  titulo.querySelectorAll("span").forEach(s => { s.innerHTML = `<i>${s.innerHTML}</i>`; });

  /* ===== Abertura ===== */
  const loader = document.getElementById("loader");
  const loaderAno = document.getElementById("loaderAno");
  document.body.classList.add("carregando");
  const terminarAbertura = () => {
    loader.classList.add("sai");
    document.body.classList.remove("carregando");
    setTimeout(() => titulo.classList.add("on"), 250);
    setTimeout(() => loader.remove(), 1200);
  };
  if (reduzir) {
    loaderAno.textContent = "2026";
    terminarAbertura();
  } else {
    const ini = 1923, fim = 2026, dur = 1500, t0 = performance.now();
    const passo = agora => {
      const p = Math.min((agora - t0) / dur, 1);
      const e = 1 - Math.pow(1 - p, 3);
      loaderAno.textContent = Math.round(ini + (fim - ini) * e);
      if (p < 1) requestAnimationFrame(passo); else setTimeout(terminarAbertura, 300);
    };
    requestAnimationFrame(passo);
  }

  vigiarImagensExternas(); /* de novo, agora com as fotos do álbum já na página */
  addEventListener("load", vigiarImagensExternas);

  /* ===== Abertura com rolagem (inspirada em sites de "scrollytelling") =====
     A seção de abertura fica presa na tela enquanto a página anda 360vh.
     Tudo é calculado a partir do progresso p (0 a 1):
     - o título "deita" para trás, como se caísse no chão da cena;
     - a câmera avança até a porta da escola, onde acende um halo dourado;
     - as quatro etapas da história se abrem uma de cada vez. */
  const heroTrilho = document.getElementById("heroTrilho");
  const heroTxt = document.getElementById("heroTxt");
  const heroArte = document.getElementById("heroArte");
  const heroEtapas = document.getElementById("heroEtapas");
  const heroRolar = document.getElementById("heroRolar");
  const etapasHero = [...heroEtapas.querySelectorAll("li")];
  const limites = [0, .4, .62, .84];
  const lim = v => Math.min(Math.max(v, 0), 1);
  const easeInOutQuad = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  let camAtual = 0, etapaAtual = -1, heroLaco = false;
  const progressoHero = () => {
    const r = heroTrilho.getBoundingClientRect();
    return lim(-r.top / (r.height - innerHeight));
  };
  const desenharHero = () => {
    const p = progressoHero();
    const h = easeInOutQuad(lim(p / .38));
    heroTxt.style.transform = `translateY(${-34 * h}vh) rotateX(${62 * h}deg) scale(${1 - .12 * h})`;
    /* no celular o título some antes e o painel só entra depois, para não se cruzarem */
    const cel = innerWidth <= 760;
    const op = cel ? 1 - lim((p - .03) / .09) : 1 - lim((p - .10) / .14);
    heroTxt.style.opacity = op;
    heroTxt.style.pointerEvents = op < .5 ? "none" : "";
    const a = cel ? lim((p - .15) / .07) : lim((p - .08) / .16);
    heroEtapas.style.opacity = a;
    heroEtapas.style.transform = `translateY(${(1 - a) * 40}px)`;
    heroEtapas.style.pointerEvents = a < .5 ? "none" : "";
    heroRolar.style.setProperty("--linha", 1 - lim(p / .10));
    heroRolar.style.opacity = 1 - lim((p - .04) / .08);
    heroRolar.style.pointerEvents = p > .1 ? "none" : "";
    const i = limites.reduce((acc, l, k) => p >= l ? k : acc, 0);
    if (i !== etapaAtual) {
      etapaAtual = i;
      heroEtapas.style.setProperty("--etapa", i + 1);
      etapasHero.forEach((li, k) => { li.classList.toggle("on", k === i); li.querySelector("button").setAttribute("aria-current", k === i ? "step" : "false"); });
    }
    /* câmera: desliza para a frente e desacelera no fim, como na referência */
    const alvo = 1 - Math.pow(1 - p, 2);
    const direto = reduzir || calmo();
    camAtual = direto ? alvo : camAtual + (alvo - camAtual) * .2;
    heroArte.style.setProperty("--g", camAtual.toFixed(4));
    heroArte.style.setProperty("--halo", lim((camAtual - .72) / .2).toFixed(3));
    document.getElementById("topoBtn")?.classList.toggle("na-abertura", heroTrilho.getBoundingClientRect().bottom > innerHeight + 2);
    return Math.abs(alvo - camAtual) > .0005;
  };
  const cicloHero = () => {
    const continuar = desenharHero();
    if (continuar) requestAnimationFrame(cicloHero); else heroLaco = false;
  };
  const acordarHero = () => { if (!heroLaco) { heroLaco = true; requestAnimationFrame(cicloHero); } };
  /* posiciona a ilustração logo abaixo do texto e garante que a porta fique visível */
  const palcoHero = document.querySelector(".hero-palco");
  const ajustarArte = () => {
    if (innerWidth <= 760) {
      heroArte.style.width = "";
      heroArte.style.top = `${Math.max(palcoHero.offsetTop + heroTxt.offsetHeight + 18, innerHeight * .44)}px`;
      return;
    }
    const topo = Math.max(palcoHero.offsetTop + heroTxt.offsetHeight + 28, innerHeight * .5);
    const larguraPorta = (innerHeight - topo - 36) / (.77 * .867);
    const largura = Math.min(innerWidth * .9, innerHeight * .54 * 1.154, larguraPorta);
    heroArte.style.top = `${topo}px`;
    heroArte.style.width = `${Math.max(largura, 300)}px`;
  };
  ajustarArte();
  addEventListener("scroll", acordarHero, { passive: true });
  addEventListener("resize", () => { ajustarArte(); acordarHero(); });
  document.fonts?.ready.then(ajustarArte);
  desenharHero();
  /* clicar numa etapa leva a página até ela */
  heroEtapas.addEventListener("click", e => {
    const b = e.target.closest("button[data-p]");
    if (!b) return;
    const topo = heroTrilho.getBoundingClientRect().top + scrollY;
    scrollTo({ top: topo + (+b.dataset.p) * (heroTrilho.offsetHeight - innerHeight), behavior: reduzir || calmo() ? "auto" : "smooth" });
  });

  /* ===== Revelar no scroll ===== */
  const obsRevelar = new IntersectionObserver(entradas => {
    entradas.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("on"); obsRevelar.unobserve(en.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 0.08}s`;
    obsRevelar.observe(el);
  });

  /* ===== 6 · Odômetro ===== */
  const montarOdo = el => {
    const alvo = +el.dataset.conta, pre = el.dataset.pre || "";
    const txt = pre + (el.dataset.ano !== undefined ? String(alvo) : alvo.toLocaleString("pt-BR"));
    el.setAttribute("aria-label", txt);
    el.innerHTML = `<span class="odo" aria-hidden="true">${[...txt].map(ch => /\d/.test(ch)
      ? `<span class="col" data-d="${ch}">${"0123456789".split("").map(n => `<span>${n}</span>`).join("")}</span>`
      : `<span class="fixo">${ch}</span>`).join("")}</span>`;
  };
  const obsContar = new IntersectionObserver(entradas => {
    entradas.forEach(en => {
      if (!en.isIntersecting) return;
      obsContar.unobserve(en.target);
      en.target.querySelectorAll(".col").forEach((c, i) => {
        c.style.transitionDelay = `${i * 0.12}s`;
        c.style.transform = `translateY(-${c.dataset.d * 1.4}em)`; /* cada dígito ocupa 1em + 0.4em de folga */
      });
    });
  }, { threshold: 0.6 });
  document.querySelectorAll("[data-conta]").forEach(el => { montarOdo(el); obsContar.observe(el); });

  /* ===== 2 · Faixas que se montam ===== */
  const montarTiras = (fig, n = 7) => {
    const img = fig.querySelector("img");
    if (!img) return;
    const box = document.createElement("div");
    box.className = "tiras";
    box.setAttribute("role", "img");
    box.setAttribute("aria-label", img.alt);
    box.style.setProperty("--img", `url("${img.getAttribute("src")}")`);
    box.style.setProperty("--n", n);
    box.innerHTML = Array.from({ length: n }, (_, i) =>
      `<i style="background-position:${(i / (n - 1)) * 100}% 0;transition-delay:${i * 0.09}s"></i>`).join("");
    img.replaceWith(box);
    new IntersectionObserver((ents, ob) => {
      if (ents[0].isIntersecting) { box.classList.add("on"); ob.disconnect(); }
    }, { threshold: 0.3 }).observe(box);
  };
  if (!reduzir) document.querySelectorAll(".retrato, .foto-larga").forEach(f => montarTiras(f));

  /* ===== 3 · Texto que se preenche ===== */
  const preenchidos = [...document.querySelectorAll(".preenche")];
  preenchidos.forEach(p => {
    p.innerHTML = p.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(" ");
  });
  const acender = () => {
    preenchidos.forEach(p => {
      const r = p.getBoundingClientRect();
      const prog = reduzir ? 1 : Math.min(Math.max((innerHeight * 0.85 - r.top) / (innerHeight * 0.5), 0), 1);
      const ws = p.querySelectorAll(".w"), lim = Math.round(prog * ws.length);
      ws.forEach((w, i) => w.classList.toggle("acesa", i < lim));
    });
  };

  /* ===== 1 · Máscara que revela ===== */
  const secRevela = document.getElementById("revela");
  const mascara = document.getElementById("mascara");
  const revelar = () => {
    const alt = secRevela.offsetHeight - innerHeight;
    const p = reduzir ? 1 : Math.min(Math.max((scrollY - secRevela.offsetTop) / alt, 0), 1);
    mascara.style.setProperty("--raio", `${6 + p * 80}%`);
    mascara.style.setProperty("--zoom", (1.12 - p * 0.12).toFixed(3));
    mascara.style.setProperty("--txt", Math.max((p - 0.6) / 0.4, 0).toFixed(3));
  };

  /* ===== Scroll: topo, fio, linha, menu ativo ===== */
  const topo = document.getElementById("topo");
  const secoes = [...document.querySelectorAll("main section[id]")];
  const links = [...document.querySelectorAll(".menu a")];
  let pedido = false;
  const aoRolar = () => {
    pedido = false;
    const y = scrollY, total = document.documentElement.scrollHeight - innerHeight;
    const p = total > 0 ? y / total : 0;
    topo.classList.toggle("solido", y > innerHeight * 0.7);


    acender();
    revelar();

    let atual = "";
    secoes.forEach(s => { if (y >= s.offsetTop - innerHeight / 3) atual = s.id; });
    links.forEach(a => a.classList.toggle("ativo", a.getAttribute("href") === `#${atual}`));
    mostrarLocal(atual);
  };
  addEventListener("scroll", () => { if (!pedido) { pedido = true; requestAnimationFrame(aoRolar); } }, { passive: true });
  addEventListener("resize", aoRolar);
  addEventListener("load", aoRolar);
  aoRolar();

  /* ===== Menu no celular ===== */
  const menuBtn = document.getElementById("menuBtn");
  const menu = document.getElementById("menu");
  menuBtn.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    menuBtn.setAttribute("aria-expanded", aberto);
    menuBtn.textContent = aberto ? "Fechar" : "Menu";
  });
  links.forEach(a => a.addEventListener("click", () => {
    menu.classList.remove("aberto");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "Menu";
  }));

  /* ===== Galeria: setas e teclado ===== */
  const moverGaleria = dir => {
    const item = galeria.firstElementChild;
    const largura = item ? item.getBoundingClientRect().width + 24 : 300;
    galeria.scrollBy({ left: dir * largura, behavior: reduzir ? "auto" : "smooth" });
  };
  document.getElementById("galAnt").addEventListener("click", () => moverGaleria(-1));
  document.getElementById("galProx").addEventListener("click", () => moverGaleria(1));
  galeria.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") { e.preventDefault(); moverGaleria(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); moverGaleria(-1); }
  });

  /* ===== 4 · Janela que nasce do card ===== */
  let aberto = null;
  const abrirFoto = card => {
    const img = card.querySelector("img"), r = img.getBoundingClientRect();
    const fundo = document.createElement("div"); fundo.className = "lb-fundo";
    const grande = document.createElement("img"); grande.className = "lb-img";
    grande.src = img.src; grande.alt = img.alt;
    const leg = document.createElement("div"); leg.className = "lb-legenda";
    leg.innerHTML = card.querySelector("figcaption").innerHTML;
    const fechar = document.createElement("button"); fechar.className = "lb-fechar";
    fechar.setAttribute("aria-label", "Fechar foto"); fechar.textContent = "×";
    const pos = rr => Object.assign(grande.style, { left: rr.left + "px", top: rr.top + "px", width: rr.width + "px", height: rr.height + "px" });
    pos(r);
    document.body.append(fundo, grande, leg, fechar);
    const razao = (img.naturalWidth || 4) / (img.naturalHeight || 3);
    let w = Math.min(innerWidth * 0.9, (innerHeight - 160) * razao), hh = w / razao;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      fundo.classList.add("on"); leg.classList.add("on");
      pos({ left: (innerWidth - w) / 2, top: (innerHeight - hh) / 2 - 30, width: w, height: hh });
    }));
    const sair = () => {
      const r2 = img.getBoundingClientRect();
      fundo.classList.remove("on"); leg.classList.remove("on"); fechar.remove();
      pos(r2);
      setTimeout(() => { fundo.remove(); grande.remove(); leg.remove(); card.focus(); }, 600);
      aberto = null;
    };
    aberto = sair;
    fundo.addEventListener("click", sair); grande.addEventListener("click", sair); fechar.addEventListener("click", sair);
    fechar.focus();
  };
  document.querySelectorAll(".foto-card").forEach(card => {
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Ampliar foto: ${card.querySelector("b").textContent}`);
    card.addEventListener("click", () => abrirFoto(card));
    card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrirFoto(card); } });
  });
  addEventListener("keydown", e => { if (e.key === "Escape" && aberto) aberto(); });

  /* ===== Estante do arquivo: linha do tempo em 3D ===== */
  const N = marcos.length, COPIAS = 3, TOTAL = N * COPIAS;
  const cores = { "Dom Barreto": "#6e2433", "Fábrica": "#8e4a30", "Escola": "#2c4f3f", "Prédio": "#5b4a2e", "Patrimônio": "#7a5a22" };
  const icones = {
    "Dom Barreto": "M12 3v18M7 8h10",
    "Fábrica": "M3 21V12l5 3v-3l5 3V4h4v17ZM3 21h18",
    "Escola": "M2 6c4-1 7 0 10 2 3-2 6-3 10-2v13c-4-1-7 0-10 2-3-2-6-3-10-2ZM12 8v13",
    "Prédio": "M12 4c4 0 6 4 6 8s-2 8-6 8-6-4-6-8 2-8 6-8ZM7 9h10M6.5 13h11M7 17h10",
    "Patrimônio": "M3 9l9-5 9 5ZM5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 20h18"
  };
  /* As épocas são definidas por ano. Assim, um acontecimento novo
     (acrescentado à mão ou pelo script ferramentas/novo_acontecimento.py)
     cai sozinho na época certa. */
  const anoDe = m => parseInt(String(m.ano).match(/\d{4}/)[0], 10);
  const eras = [
    { nome: "Origens", de: 0, ate: 1929 },
    { nome: "Indústria", de: 1930, ate: 1979 },
    { nome: "Nova casa", de: 1980, ate: 1999 },
    { nome: "Patrimônio", de: 2000, ate: 9999 }
  ].map(e => {
    const idx = marcos.map((m, i) => [anoDe(m), i]).filter(([a]) => a >= e.de && a <= e.ate).map(([, i]) => i);
    return { ...e, ini: Math.min(...idx), fim: Math.max(...idx) };
  }).filter(e => isFinite(e.ini));
  const icone = (tag, cls) => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${icones[tag]}" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>`;
  const capaHTML = m => `
    <div class="capa-in">
      <i class="canto c1" aria-hidden="true"></i><i class="canto c2" aria-hidden="true"></i><i class="canto c3" aria-hidden="true"></i><i class="canto c4" aria-hidden="true"></i>
      <small>Arquivo · EE Dom Barreto</small>
      <span class="capa-ano">${m.ano}</span>
      ${icone(m.tag, "capa-ico")}
      <b class="capa-tit">${m.titulo}</b>
      <p class="capa-txt">${m.texto}</p>
      <span class="capa-tag">${m.tag}</span>
    </div>`;

  const paginaHTML = (m, i, link = false) => `
    <div class="pag-in">
      <small>Ficha nº ${String(i + 1).padStart(2, "0")}</small>
      <span class="pag-ano">${m.ano}</span>
      <b class="pag-tit">${m.titulo}</b>
      <span class="pag-orn" aria-hidden="true">✦</span>
      <p class="pag-txt">${m.detalhe}</p>
      ${link ? `<a class="pag-fonte" href="${m.url}" target="_blank" rel="noopener">Fonte: ${m.fonte} ↗</a>` : `<span class="pag-fonte">${m.fonte}</span>`}
    </div>`;

  const palco = document.getElementById("palco");
  const estante = document.getElementById("estante");
  const anel = document.getElementById("anelAbrir");
  const legTit = document.getElementById("legTit");
  const legSub = document.getElementById("legSub");
  const legNum = document.getElementById("legNum");
  const erasNav = document.getElementById("eras");
  const erasInd = document.getElementById("erasInd");
  const mod = (a, b) => ((a % b) + b) % b;

  /* abas das épocas */
  erasNav.insertAdjacentHTML("beforeend",
    `<button data-era="-1">Todas</button>` + eras.map((e, i) => `<button data-era="${i}">${e.nome}</button>`).join(""));
  const abas = [...erasNav.querySelectorAll("button")];

  /* caixas: 13 acontecimentos repetidos 3 vezes para a estante não ter fim */
  const caixas = [];
  for (let v = 0; v < TOTAL; v++) {
    const m = marcos[v % N];
    const el = document.createElement("div");
    el.className = "caixa";
    el.style.setProperty("--c", cores[m.tag]);
    el.innerHTML = `
      <div class="face lb"><i class="lb-nerv" aria-hidden="true"></i>${icone(m.tag, "lb-ico")}<span class="lb-rot"><span class="lb-tit">${m.titulo}</span></span><span class="lb-ano${String(m.ano).length > 4 ? " longo" : ""}">${m.ano}</span><i class="lb-nerv" aria-hidden="true"></i></div>
      <div class="face cp"><div class="pagina">${paginaHTML(m, v % N)}</div><div class="porta"><div class="frente">${capaHTML(m)}</div><div class="verso"></div></div></div>`;
    palco.append(el);
    const c = { el, v, lift: 0 };
    caixas.push(c);
  }

  /* descobre a caixa sob o ponteiro pela posição na tela */
  const caixaEm = (x, y) => {
    let melhor = null, z = -1;
    caixas.forEach(c => {
      if (c.el.style.visibility === "hidden") return;
      const face = c.el.querySelector(Math.abs(relativo(c.v)) < 0.5 ? ".cp" : ".lb");
      const r = face.getBoundingClientRect();
      const zi = +c.el.style.zIndex || 0;
      if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom && zi > z) { z = zi; melhor = c; }
    });
    return melhor;
  };
  estante.addEventListener("click", e => {
    if (suprimirClique || e.target.closest("button")) return;
    const c = caixaEm(e.clientX, e.clientY);
    if (!c) return;
    const r = relativo(c.v);
    if (Math.abs(r) < 0.5) abrirFicha(); else T = Math.round(T + r);
    acordar();
  });
  estante.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    const c = caixaEm(e.clientX, e.clientY);
    hover = c ? c.v : -1;
  });
  estante.addEventListener("pointerleave", () => { hover = -1; });

  /* geometria: tudo sai da altura H */
  let H = 0, ws = 0, d = 0, gap = 0;
  const medir = () => {
    const sonda = document.createElement("div");
    sonda.style.cssText = "position:absolute;visibility:hidden;height:var(--H)";
    estante.append(sonda);
    H = sonda.getBoundingClientRect().height; sonda.remove();
    ws = H * 0.2; d = H * 0.62; gap = H * 0.035;
    palco.style.setProperty("--ws", ws + "px");
    palco.style.setProperty("--d", d + "px");
  };
  medir();

  /* estado do movimento */
  let s = 2 + N, T = s, hover = -1, ativo = -1, tiltX = 0, tiltY = 0;
  let mxE = innerWidth / 2, myE = 0, naCapa = false, fichaAberta = false;
  let arrasto = null, suprimirClique = false, ultimo = performance.now(), rodando = false, visivel = false;

  const relativo = v => { let r = mod(v - s, TOTAL); if (r > TOTAL / 2) r -= TOTAL; return r; };
  const suave = x => x * x * (3 - 2 * x);
  const B = r => Math.abs(r) < 1 ? (r + Math.sin(Math.PI * r) / Math.PI) / 2 : Math.sign(r) * 0.5;
  const posX = r => r * (ws + gap) + (d - ws + 1.6 * gap) * B(r);

  /* legenda que passa por uma máscara */
  const trocarTexto = (mask, texto, dir) => {
    if (reduzir || !mask.firstChild) { mask.innerHTML = ""; const sp = document.createElement("span"); sp.textContent = texto; mask.append(sp); return; }
    const novo = document.createElement("span"); novo.textContent = texto;
    [...mask.children].forEach(velho => {
      if (velho.dataset.saindo) return;
      velho.dataset.saindo = "1";
      const atual = getComputedStyle(velho).transform;
      velho.animate([{ transform: atual === "none" ? "translateY(0)" : atual }, { transform: `translateY(${-dir * 105}%)` }],
        { duration: 650, easing: "cubic-bezier(.2,.8,.2,1)", fill: "forwards" }).onfinish = () => velho.remove();
    });
    mask.append(novo);
    novo.animate([{ transform: `translateY(${dir * 105}%)` }, { transform: "translateY(0)" }],
      { duration: 650, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both" });
  };

  let modoTodas = false;
  const moverIndicador = () => {
    const e = modoTodas ? -1 : eras.findIndex(x => ativo >= x.ini && ativo <= x.fim);
    abas.forEach(b => b.classList.toggle("on", +b.dataset.era === e));
    const alvo = abas.find(b => +b.dataset.era === e);
    if (alvo) { erasInd.style.width = alvo.offsetWidth + "px"; erasInd.style.transform = `translateX(${alvo.offsetLeft}px)`; }
  };

  const definirAtivo = (i, dir) => {
    ativo = i;
    const m = marcos[i];
    trocarTexto(legTit, m.titulo, dir);
    trocarTexto(legSub, `${m.ano} · ${m.tag}`, dir);
    legNum.textContent = `Livro ${String(i + 1).padStart(2, "0")} de ${String(N).padStart(2, "0")}`;
    moverIndicador();
  };

  /* um quadro de animação */
  const quadro = agora => {
    const dt = Math.min((agora - ultimo) / 1000, 0.05); ultimo = agora;
    const k = reduzir ? 1000 : (arrasto && arrasto.ativo ? 18 : 5.2);
    s += (T - s) * (1 - Math.exp(-k * dt));
    if (Math.abs(T - s) < 1e-4) s = T;
    if (Math.abs(s) > TOTAL * 20) { const sh = Math.round(s / N) * N; s -= sh; T -= sh; }

    const W = estante.clientWidth;
    const box = estante.getBoundingClientRect();
    const cy = box.top + box.height / 2, cx = box.left + W / 2;
    naCapa = !fichaAberta && !modoTodas && box.bottom > 0 && box.top < innerHeight && Math.abs(mxE - cx) < 0.55 * d && Math.abs(myE - cy) < 0.55 * H && Math.abs(T - s) < 0.3;
    const alvoY = naCapa ? (mxE - cx) / (0.55 * d) * 9 : (mxE - cx) / innerWidth * 5;
    const alvoX = naCapa ? -(myE - cy) / (H / 2) * 6 : 0;
    const f = 1 - Math.exp(-7 * dt);
    tiltY += (alvoY - tiltY) * f; tiltX += (alvoX - tiltX) * f;

    const fl = reduzir ? 1 : 1 - Math.exp(-12 * dt);
    caixas.forEach(c => {
      const r = relativo(c.v), x = posX(r);
      if (Math.abs(x) > W / 2 + 1.5 * d) { c.el.style.visibility = "hidden"; return; }
      c.el.style.visibility = "";
      c.lift += ((c.v === hover && Math.abs(r) > 0.5 ? 1 : 0) - c.lift) * fl;
      const o = suave(Math.max(0, 1 - Math.abs(r)));
      c.el.style.transform = `translate3d(${x}px, ${-o * 0.025 * H - c.lift * 0.05 * H}px, ${o * 0.2 * H}px) rotateZ(${-4 * o}deg) rotateX(${tiltX * o}deg) rotateY(${-90 * o + tiltY * o}deg)`;
      c.el.style.zIndex = Math.round(100 - Math.abs(r) * 4);
      c.el.style.setProperty("--sl", (o * 0.55).toFixed(3));
      c.el.style.setProperty("--sc", ((1 - o) * 0.5).toFixed(3));
      c.el.classList.toggle("aberta", Math.abs(r) < 0.5);
    });

    const idx = mod(Math.round(s), N);
    if (idx !== ativo) definirAtivo(idx, Math.sign(T - s) || 1);

    const esc = fichaAberta ? 0 : suave(Math.max(0, 1 - Math.abs(T - s) * 3));
    anel.style.transform = `translate(-50%, -50%) scale(${esc})`;
    anel.style.left = `${W / 2 - 0.5 * d - 4}px`;
    anel.style.top = `calc(50% + ${0.36 * H}px)`;

    const cur = document.getElementById("cursor");
    if (cur) {
      cur.classList.toggle("abrir", naCapa);
      cur.classList.toggle("lombada", !naCapa && hover >= 0 && Math.abs(relativo(hover)) > 0.5);
    }

    const parado = Math.abs(T - s) < 1e-4 && !arrasto && caixas.every(c => c.lift < 0.001 || c.v === hover);
    if (visivel && !(parado && !estante.matches(":hover"))) requestAnimationFrame(quadro);
    else rodando = false;
  };
  const acordar = () => { if (!rodando) { rodando = true; ultimo = performance.now(); requestAnimationFrame(quadro); } };

  new IntersectionObserver(ents => { visivel = ents[0].isIntersecting; if (visivel) acordar(); }).observe(estante);
  addEventListener("pointermove", e => { mxE = e.clientX; myE = e.clientY; if (visivel) acordar(); }, { passive: true });
  addEventListener("resize", () => { medir(); acordar(); });

  /* controles */
  const passo = n => { T = Math.round(T) + n; acordar(); };
  document.getElementById("estAnt").addEventListener("click", () => passo(-1));
  document.getElementById("estProx").addEventListener("click", () => passo(1));
  anel.addEventListener("click", () => abrirFicha());
  estante.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") { e.preventDefault(); passo(-1); }
    if (e.key === "ArrowRight") { e.preventDefault(); passo(1); }
    if (e.key === "Enter") { e.preventDefault(); abrirFicha(); }
  });
  /* ===== "Todas": a linha do tempo inteira de uma vez =====
     As cores mudam com o passar do tempo: sépia nas origens, tijolo na era
     da fábrica, vinho na virada, verde na escola nova e dourado no centenário. */
  const linhaToda = document.getElementById("linhaToda");
  const paradas = ["#6b4a2e", "#8e4a30", "#6e2433", "#2c4f3f", "#b8924a"];
  const hex = h => [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16));
  const corNoTempo = t => {
    const pos = t * (paradas.length - 1), k = Math.min(Math.floor(pos), paradas.length - 2), f = pos - k;
    const [a, b] = [hex(paradas[k]), hex(paradas[k + 1])];
    return `rgb(${a.map((v, j) => Math.round(v + (b[j] - v) * f)).join(",")})`;
  };
  const coresTempo = marcos.map((_, i) => corNoTempo(N > 1 ? i / (N - 1) : 0));
  linhaToda.style.setProperty("--grad", `linear-gradient(90deg, ${coresTempo.join(", ")})`);
  linhaToda.innerHTML = `
    <div class="lt-trilho">
      <div class="lt-eras">${eras.map(e => `<span class="lt-era" style="--de:${e.ini};--ate:${e.fim};--n:${N};--c:${coresTempo[Math.round((e.ini + e.fim) / 2)]}">${e.nome}</span>`).join("")}</div>
      <ol class="lt-livros">${marcos.map((m, i) => `
        <li style="--c:${coresTempo[i]};--i:${i}">
          <button type="button" class="lt-livro" data-i="${i}" aria-label="${m.ano}: ${m.titulo}. Abrir na estante">
            <span class="lt-lombada"><i class="lt-nerv"></i><span class="lt-tit">${m.titulo}</span><i class="lt-nerv"></i></span>
          </button>
          <span class="lt-ponto" aria-hidden="true"></span>
          <span class="lt-ano">${m.ano}</span>
        </li>`).join("")}</ol>
      <div class="lt-linha" aria-hidden="true"><i></i></div>
    </div>
    <p class="lt-dica"><span class="so-celular">Arraste para o lado para ver todos os anos. </span>Clique em um livro para abri-lo na estante.</p>`;
  const legendaEl = document.querySelector("#linha .legenda");
  const mostrarTodas = () => {
    modoTodas = true; moverIndicador();
    estante.hidden = true; legendaEl.hidden = true; linhaToda.hidden = false;
    hover = -1; document.getElementById("cursor")?.classList.remove("abrir", "lombada");
    linhaToda.classList.remove("entra"); void linhaToda.offsetWidth; linhaToda.classList.add("entra");
  };
  const voltarEstante = () => {
    if (!modoTodas) return;
    modoTodas = false; estante.hidden = false; legendaEl.hidden = false; linhaToda.hidden = true;
    medir(); acordar(); moverIndicador();
  };
  const irPara = alvo => {
    let delta = mod(alvo - Math.round(T), N);
    if (delta > N / 2) delta -= N;
    T = Math.round(T) + delta; acordar();
  };
  linhaToda.addEventListener("click", e => {
    const b = e.target.closest(".lt-livro");
    if (!b) return;
    voltarEstante(); irPara(+b.dataset.i);
    estante.scrollIntoView({ behavior: reduzir || calmo() ? "auto" : "smooth", block: "center" });
  });
  abas.forEach(b => b.addEventListener("click", () => {
    const e = +b.dataset.era;
    if (e < 0) { mostrarTodas(); return; }
    voltarEstante(); irPara(eras[e].ini);
  }));

  /* arrastar a estante */
  estante.addEventListener("pointerdown", e => {
    if (e.button !== 0 || e.target.closest("button")) return;
    arrasto = { x: e.clientX, T0: T, ativo: false };
  });
  addEventListener("pointermove", e => {
    if (!arrasto) return;
    const dx = e.clientX - arrasto.x;
    if (!arrasto.ativo && Math.abs(dx) > 5) { arrasto.ativo = true; estante.classList.add("arrastando"); }
    if (arrasto.ativo) { T = arrasto.T0 - dx / (ws + gap); acordar(); }
  });
  addEventListener("pointerup", () => {
    if (!arrasto) return;
    if (arrasto.ativo) { suprimirClique = true; setTimeout(() => { suprimirClique = false; }, 50); }
    arrasto = null; estante.classList.remove("arrastando");
    T = Math.round(T); acordar();
  });

  /* ficha que nasce da capa */
  const ficha = document.getElementById("ficha");
  const fichaCapa = document.getElementById("fichaCapa");
  const linhasFicha = [...ficha.querySelectorAll(".m > *")];
  const ease = "cubic-bezier(.76,0,.18,1)";
  const rectCapa = () => {
    let melhor = caixas[0], dist = 99;
    caixas.forEach(c => { const r = Math.abs(relativo(c.v)); if (r < dist) { dist = r; melhor = c; } });
    return melhor.el.querySelector(".cp").getBoundingClientRect();
  };
  const recorte = r => `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round 4px)`;

  const livroEl = () => fichaCapa.querySelector(".livro") || document.createElement("div");
  const preencherFicha = () => {
    const m = marcos[ativo];
    document.getElementById("fichaTit").textContent = `${m.ano}: ${m.titulo}`;
    fichaCapa.style.setProperty("--c", cores[m.tag]);
    fichaCapa.innerHTML = `<div class="livro"><div class="livro-pag">${paginaHTML(m, ativo, true)}</div><div class="livro-capa"><div class="frente">${capaHTML(m)}</div><div class="verso"><div class="exlibris"><small>Ex libris</small><span>EE Dom Barreto</span><em>Campinas · desde 1925</em></div></div></div></div>`;
  };
  const subirLinhas = (atraso) => {
    linhasFicha.forEach((l, i) => l.animate([{ transform: "translateY(110%)" }, { transform: "translateY(0)" }],
      { duration: reduzir ? 1 : 900, delay: reduzir ? 0 : atraso + i * 75, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both" }));
    const livro = livroEl();
    livro.classList.remove("aberto");
    setTimeout(() => livro.classList.add("aberto"), reduzir ? 0 : atraso + 500);
  };

  const caixaAtiva = () => {
    let melhor = caixas[0], dist = 99;
    caixas.forEach(c => { const r = Math.abs(relativo(c.v)); if (r < dist) { dist = r; melhor = c; } });
    return melhor.el;
  };
  function abrirFicha() {
    if (fichaAberta) return;
    T = Math.round(T); s = T;
    fichaAberta = true;
    acordar();
    const caixa = caixaAtiva();
    caixa.classList.add("abrindo");
    setTimeout(() => crescerFolha(caixa), reduzir ? 0 : 900);
  }
  function crescerFolha(caixa) {
    preencherFicha();
    const r = caixa.querySelector(".cp").getBoundingClientRect();
    ficha.classList.add("on");
    ficha.style.transformOrigin = `${r.left + r.width / 2}px ${r.top + r.height / 2}px`;
    document.documentElement.classList.add("travado");
    ficha.animate([{ clipPath: recorte(r), transform: "rotate(-4deg)" }, { clipPath: "inset(0 0 0 0 round 0)", transform: "rotate(0)" }],
      { duration: reduzir ? 1 : 1050, easing: ease, fill: "both" });
    subirLinhas(620);
    document.getElementById("fichaFechar").focus();
    acordar();
  }
  function fecharFicha() {
    if (!fichaAberta) return;
    const r = rectCapa();
    const anim = ficha.animate([{ clipPath: "inset(0 0 0 0 round 0)", transform: "rotate(0)" }, { clipPath: recorte(r), transform: "rotate(-4deg)" }],
      { duration: reduzir ? 1 : 850, easing: ease, fill: "both" });
    anim.onfinish = () => {
      ficha.classList.remove("on");
      ficha.getAnimations({ subtree: true }).forEach(a => a.cancel());
      fichaAberta = false;
      caixas.forEach(c => c.el.classList.remove("abrindo"));
      livroEl().classList.remove("aberto");
      document.documentElement.classList.remove("travado");
      estante.focus({ preventScroll: true });
      acordar();
    };
  }
  const trocarNaFicha = n => {
    T = Math.round(T) + n; s = T;
    definirAtivo(mod(Math.round(s), N), n);
    livroEl().classList.remove("aberto");
    setTimeout(() => { preencherFicha(); subirLinhas(0); }, reduzir ? 0 : 450);
    acordar();
  };
  document.getElementById("fichaFechar").addEventListener("click", fecharFicha);
  document.getElementById("fichaAnt").addEventListener("click", () => trocarNaFicha(-1));
  document.getElementById("fichaProx").addEventListener("click", () => trocarNaFicha(1));
  addEventListener("keydown", e => { if (e.key === "Escape" && fichaAberta) fecharFicha(); });

  acordar();

  /* ===== Do casulo ao tecido ===== */
  const cicloSec = document.getElementById("seda");
  const cicloFio = document.getElementById("cicloFio");
  const etapas = [...document.querySelectorAll(".etapa")];
  const animarCiclo = () => {
    const r = cicloSec.getBoundingClientRect();
    const p = reduzir ? 1 : Math.min(Math.max((innerHeight * 0.75 - r.top) / (r.height * 0.7), 0), 1);
    cicloFio.style.strokeDasharray = "1";
    cicloFio.style.strokeDashoffset = String(1 - p);
    etapas.forEach((e, i) => {
      const on = p >= i / etapas.length + 0.04 || reduzir;
      e.classList.toggle("on", on);
      /* as animações SVG (pano e carretel) só andam com a etapa acesa e fora do modo calmo */
      const svg = e.querySelector("svg");
      if (svg.pauseAnimations) on && !reduzir && !calmo() ? svg.unpauseAnimations() : svg.pauseAnimations();
    });
  };
  addEventListener("scroll", animarCiclo, { passive: true });
  document.getElementById("modoCalmo")?.addEventListener("change", () => setTimeout(animarCiclo));
  animarCiclo();

  /* ===== Glossário com cartões que viram =====
     12 palavras separadas por tipo. Os filtros mostram só um tipo; o contador
     marca quantas palavras a pessoa já descobriu. Ao descobrir todas, confete. */
  const tiposGlos = {
    "Seda": { ico: icones["Prédio"], cor: "#8e4a30" },
    "Patrimônio": { ico: icones["Patrimônio"], cor: "#7a5a22" },
    "Escola": { ico: icones["Escola"], cor: "#2c4f3f" },
    "Pessoas": { ico: icones["Dom Barreto"], cor: "#6e2433" }
  };
  const termos = [
    { tipo: "Seda", t: "Sericicultura", d: "A criação do bicho-da-seda para produzir seda. Inclui cultivar amoreiras, criar as lagartas e colher os casulos." },
    { tipo: "Seda", t: "Casulo", d: "A “casinha” que a lagarta tece em volta do próprio corpo, enrolando um fio de seda, para se transformar em mariposa." },
    { tipo: "Seda", t: "Fiação", d: "Etapa da fábrica em que os fios de vários casulos são juntados e enrolados, formando um fio mais forte." },
    { tipo: "Seda", t: "Tecelagem", d: "Trabalho de cruzar fios em um tear para formar o tecido." },
    { tipo: "Patrimônio", t: "Patrimônio cultural", d: "Bens que guardam a memória e a identidade de um povo, como prédios, documentos, festas e saberes, e por isso devem ser preservados." },
    { tipo: "Patrimônio", t: "Tombamento", d: "Ato do poder público que protege um bem de valor histórico ou cultural. Um prédio tombado não pode ser demolido nem descaracterizado." },
    { tipo: "Patrimônio", t: "CONDEPACC", d: "Conselho de Defesa do Patrimônio Cultural de Campinas, criado pela Lei nº 5.885, de 17 de dezembro de 1987. É ele quem decide o que é tombado na cidade." },
    { tipo: "Escola", t: "Grupo escolar", d: "Modelo de escola primária pública que reunia várias classes em um mesmo prédio, cada uma com seu professor. Foi assim que a Dom Barreto começou." },
    { tipo: "Escola", t: "Conesp", d: "Companhia Estadual de Construções Escolares, empresa do Governo de São Paulo responsável por obras em escolas estaduais." },
    { tipo: "Escola", t: "EJA", d: "Educação de Jovens e Adultos: ensino para quem não pôde concluir os estudos na idade esperada." },
    { tipo: "Pessoas", t: "Patrono", d: "Pessoa homenageada que dá nome a uma escola ou instituição. O patrono desta escola é Dom Francisco de Campos Barreto." },
    { tipo: "Pessoas", t: "Bispo", d: "Líder da Igreja Católica responsável por uma diocese, que é a região sob seus cuidados." }
  ];
  const glosGrade = document.getElementById("glosGrade");
  const glosFiltros = document.getElementById("glosFiltros");
  const glosConta = document.getElementById("glosConta");
  const glosBarra = document.getElementById("glosBarra");
  const vistos = new Set();
  glosFiltros.innerHTML = ["Todas", ...Object.keys(tiposGlos)].map((t, i) =>
    `<button type="button" class="glos-filtro${i ? "" : " on"}" data-tipo="${t}" aria-pressed="${!i}">${i ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${tiposGlos[t].ico}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>` : ""}${t}<span>${i ? termos.filter(x => x.tipo === t).length : termos.length}</span></button>`).join("");
  glosGrade.innerHTML = termos.map((x, i) => `
    <button class="carta" style="--c:${tiposGlos[x.tipo].cor};--i:${i}" data-tipo="${x.tipo}" aria-pressed="false" aria-label="${x.t}: clique para ver o significado">
      <span class="carta-in">
        <span class="carta-frente spot"><span class="carta-topo"><small>${x.tipo}</small><svg class="carta-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${tiposGlos[x.tipo].ico}" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg></span><b>${x.t}</b><em><span class="vira-ico" aria-hidden="true">↻</span> Toque para virar</em></span>
        <span class="carta-verso"><small>${x.tipo}</small><b>${x.t}</b><span class="carta-def">${x.d}</span></span>
      </span>
    </button>`).join("");
  const cartas = [...glosGrade.querySelectorAll(".carta")];
  const atualizarConta = () => {
    glosConta.textContent = `${vistos.size} de ${termos.length}`;
    glosBarra.style.width = `${vistos.size / termos.length * 100}%`;
  };
  atualizarConta();
  /* entrada: os cartões giram e caem no lugar, um depois do outro */
  new IntersectionObserver((ents, ob) => {
    if (!ents[0].isIntersecting) return;
    glosGrade.classList.add("entrou"); ob.disconnect();
  }, { threshold: 0.15 }).observe(glosGrade);
  cartas.forEach((c, i) => {
    c.addEventListener("click", () => {
      const v = c.classList.toggle("virada");
      c.setAttribute("aria-pressed", v);
      c.setAttribute("aria-label", v ? `${termos[i].t}: ${termos[i].d}` : `${termos[i].t}: clique para ver o significado`);
      if (v && !vistos.has(i)) {
        vistos.add(i); atualizarConta();
        if (vistos.size === termos.length) {
          glosConta.parentElement.classList.add("completo");
          if (typeof confete === "function") confete(c, 50);
          mostrarAvisoGlos();
        }
      }
    });
    /* inclinação 3D seguindo o mouse */
    c.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse" || reduzir || calmo()) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--tx", `${((e.clientY - r.top) / r.height - 0.5) * -10}deg`);
      c.style.setProperty("--ty", `${((e.clientX - r.left) / r.width - 0.5) * 12}deg`);
    });
    c.addEventListener("pointerleave", () => { c.style.setProperty("--tx", "0deg"); c.style.setProperty("--ty", "0deg"); });
  });
  const mostrarAvisoGlos = () => {
    const a = document.querySelector(".aviso");
    if (!a) return;
    a.textContent = "Você descobriu todas as palavras!"; a.classList.add("on");
    setTimeout(() => a.classList.remove("on"), 2600);
  };
  glosFiltros.addEventListener("click", e => {
    const b = e.target.closest(".glos-filtro");
    if (!b) return;
    glosFiltros.querySelectorAll(".glos-filtro").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
    const tipo = b.dataset.tipo;
    let n = 0;
    cartas.forEach(c => {
      const mostra = tipo === "Todas" || c.dataset.tipo === tipo;
      c.hidden = !mostra;
      if (mostra) { c.style.setProperty("--i", n++); c.classList.remove("pula"); void c.offsetWidth; c.classList.add("pula"); }
    });
  });

  /* ===== Quiz =====
     A cada partida o site sorteia 5 perguntas de um banco de 8 e embaralha as
     alternativas. Os casulos no topo mostram os acertos; quem acerta ganha um
     confete de fios de seda. Dá para responder pelo teclado: A, B, C e Enter. */
  const bancoPerguntas = [
    { p: "Em que ano a Indústria de Seda Nacional inaugurou seus prédios em Campinas?", o: ["1901", "1923", "1950"], c: 1, e: "Foi em 22 de maio de 1923." },
    { p: "O que era criado no antigo Instituto de Sericultura?", o: ["Café", "Bicho-da-seda", "Algodão"], c: 1, e: "Sericicultura é a criação do bicho-da-seda." },
    { p: "Qual órgão tombou o prédio da escola em 2010?", o: ["IPHAN", "CONDEPACC", "Conesp"], c: 1, e: "O CONDEPACC aprovou o tombamento por unanimidade em 12 de agosto de 2010." },
    { p: "Quantos alunos a escola tinha em 1982, quando ganhou o novo prédio?", o: ["Cerca de 300", "Cerca de 1.100", "Cerca de 5.000"], c: 1, e: "Eram cerca de 1.100 alunos, segundo o Correio Popular de 1982." },
    { p: "Por que o conselho pediu para preservar as amoreiras?", o: ["Davam sombra ao pátio", "Eram as árvores mais antigas da cidade", "Suas folhas alimentavam o bicho-da-seda"], c: 2, e: "As folhas da amoreira são o alimento do bicho-da-seda." },
    { p: "Qual era o lema episcopal de Dom Barreto?", o: ["Dominus regit me", "Ora et labora", "Fiat lux"], c: 0, e: "Dominus regit me quer dizer “O Senhor me conduz”." },
    { p: "Até quantos metros pode ter o fio de um único casulo?", o: ["Cerca de 15 metros", "Até 1.500 metros", "Mais de 100 quilômetros"], c: 1, e: "Cada casulo é feito de um único fio, que pode ter até 1.500 metros." },
    { p: "De onde vinham as máquinas da tecelagem da fábrica?", o: ["Itália", "Japão", "Estados Unidos"], c: 0, e: "As máquinas da fábrica vinham da Itália." },
    { p: "Onde nasceu Dom Barreto, o patrono da escola?", o: ["No distrito de Sousas, em Campinas", "Em Pelotas, no Rio Grande do Sul", "Na cidade de São Paulo"], c: 0, e: "Ele nasceu em 28 de março de 1877, em Sousas, distrito de Campinas." },
    { p: "Antes de voltar a Campinas, Dom Barreto foi bispo de qual cidade?", o: ["Santos", "Pelotas", "Ribeirão Preto"], c: 1, e: "Em 1911 ele se tornou bispo de Pelotas, no Rio Grande do Sul." },
    { p: "Em que ano a Escola Dom Barreto foi fundada?", o: ["1900", "1925", "1982"], c: 1, e: "A escola nasceu em 1925 e completou cem anos em 2025." },
    { p: "Em que avenida ficava o antigo prédio da escola, antes da mudança?", o: ["Avenida da Saudade", "Avenida General Carneiro", "Avenida Brasil"], c: 0, e: "Ficava na Avenida da Saudade, 543, e foi demolido em 1984." },
    { p: "Qual grupo comprou a fábrica de seda em 1935?", o: ["Votorantim", "Klabin", "Matarazzo"], c: 2, e: "As Indústrias Reunidas Francisco Matarazzo compraram as edificações da fábrica." },
    { p: "Em quantas unidades foi dividida a Tecelagem de Seda Brasileira?", o: ["Duas", "Três", "Cinco"], c: 1, e: "Campinas, Rio Claro e Ribeirão Preto." },
    { p: "Até quando o bicho-da-seda foi criado no prédio da escola?", o: ["Até os anos 1930", "Até meados dos anos 1970", "Até os anos 2000"], c: 1, e: "O setor de sericicultura funcionou no prédio até meados da década de 1970." },
    { p: "Quantos operários, aproximadamente, trabalhavam na fábrica de seda?", o: ["Cerca de 100", "Cerca de 1.000", "Cerca de 10.000"], c: 1, e: "A fábrica tinha cerca de mil operários." },
    { p: "O que foi mantido no restauro do prédio, em 1982?", o: ["Só a fachada", "Nada: o prédio foi reconstruído", "Paredes, colunas, tijolos aparentes, ladrilhos e tacos"], c: 2, e: "A Conesp manteve esses elementos originais, e a fachada ganhou a inscrição “Escola Dom Barreto”." },
    { p: "Que inscrição a fachada ganhou no restauro de 1982?", o: ["Seda Nacional", "Escola Dom Barreto", "Instituto de Sericultura"], c: 1, e: "Segundo o Correio Popular de 1982, o restauro deu à fachada o nome da escola." },
    { p: "Que obra Dom Barreto promoveu em 1923?", o: ["A maior reforma da Catedral de Campinas", "A construção do Teatro Municipal", "A abertura de uma estação de trem"], c: 0, e: "Ele promoveu a maior reforma da Catedral, em 1923." },
    { p: "Qual instituição religiosa Dom Barreto fundou?", o: ["O Instituto das Missionárias de Jesus Crucificado", "A Ordem dos Beneditinos", "A Companhia de Jesus"], c: 0, e: "Ele fundou o Instituto das Missionárias de Jesus Crucificado." },
    { p: "Quantos anos a escola comemorou em 22 de agosto de 1984?", o: ["25 anos", "59 anos", "100 anos"], c: 1, e: "Foram 59 anos, o que situa a fundação em 1925." },
    { p: "O que significa a sigla EJA?", o: ["Ensino Jurídico Avançado", "Escola de Jovens Artistas", "Educação de Jovens e Adultos"], c: 2, e: "É o ensino para quem não pôde concluir os estudos na idade esperada." }
  ];

  /* Segundo quiz: só sobre a escola, ontem e hoje. Todas as respostas estão
     nas seções do site, com as fontes listadas em "Fontes e referências". */
  const bancoEscola = [
    { p: "Qual é o endereço atual da Escola Dom Barreto?", o: ["Av. General Carneiro, 120", "Av. da Saudade, 543", "Rua 7 de Setembro, 120"], c: 0, e: "A escola fica na Av. General Carneiro, 120, no bairro Ponte Preta." },
    { p: "Em que bairro de Campinas fica a escola?", o: ["Ponte Preta", "Cambuí", "Sousas"], c: 0, e: "Ela fica na Ponte Preta, perto do Estádio Moisés Lucarelli." },
    { p: "Que estádio fica perto da escola, segundo o mapa do site?", o: ["Moisés Lucarelli", "Brinco de Ouro", "Pacaembu"], c: 0, e: "O Estádio Moisés Lucarelli aparece no mapa, pertinho da escola." },
    { p: "Por quantos anos a escola funcionou no prédio da Avenida da Saudade?", o: ["25 anos", "52 anos", "100 anos"], c: 1, e: "Foram 52 anos no antigo prédio, segundo o Correio Popular de 1984." },
    { p: "Como o Correio Popular descrevia o antigo prédio da Avenida da Saudade?", o: ["O mais antigo prédio escolar de Campinas", "O maior prédio do centro", "O primeiro prédio tombado da cidade"], c: 0, e: "O jornal o apontava como o mais antigo prédio escolar de Campinas." },
    { p: "Como a Dom Barreto começou, em 1925?", o: ["Como um grupo escolar", "Como um colégio particular", "Como uma faculdade"], c: 0, e: "Ela começou como Grupo Escolar Dom Barreto: várias classes num mesmo prédio, cada uma com seu professor." },
    { p: "Segundo a historiadora Rosa Fátima de Souza, o Grupo Escolar Dom Barreto estava entre…", o: ["Os sete primeiros grupos escolares de Campinas", "As dez maiores escolas do Brasil", "As primeiras escolas técnicas do estado"], c: 0, e: "O estudo dela lista a Dom Barreto, de 1925, entre os sete primeiros grupos escolares da cidade." },
    { p: "Quem era a diretora da escola em 1982, quando veio o prédio novo?", o: ["Maria Fernanda Schiavinatto", "Rosa Fátima de Souza", "João Falchi Trinca"], c: 0, e: "Era Maria Fernanda Schiavinatto. Rosa Fátima de Souza é a historiadora, e João Falchi Trinca, o jornalista do acervo." },
    { p: "Em 1982, quantos anos a diretora Maria Fernanda Schiavinatto tinha dedicado à Dom Barreto?", o: ["5 anos", "28 anos", "50 anos"], c: 1, e: "Dos 33 anos de magistério, 28 tinham sido dedicados à Dom Barreto." },
    { p: "Quem se mobilizou para a escola ganhar um prédio novo?", o: ["Só o governo federal", "Os operários da fábrica de seda", "Pais, professores, vereadores e jornalistas"], c: 2, e: "Foi uma luta da comunidade, que durou mais de três anos." },
    { p: "Quanto tempo durou a mobilização pelo novo prédio?", o: ["Cerca de um mês", "Mais de três anos", "Vinte anos"], c: 1, e: "Foram mais de três anos de mobilização até o restauro de 1982." },
    { p: "Quem era dono do antigo prédio da Avenida da Saudade?", o: ["O grupo Matarazzo", "A família Gagliardi", "A Igreja Católica"], c: 1, e: "A família Gagliardi, herdeira do imóvel, pretendia vender o terreno." },
    { p: "Quanto tempo depois do aniversário de 59 anos começou a demolição do prédio antigo?", o: ["Dois dias", "Dois meses", "Dois anos"], c: 0, e: "A escola fez 59 anos em 22 de agosto de 1984, e a demolição começou no dia 24." },
    { p: "Que etapas de ensino a escola oferece hoje?", o: ["Só Ensino Fundamental", "Ensino Fundamental, Ensino Médio e EJA", "Ensino Médio e faculdade"], c: 1, e: "Segundo o Censo Escolar 2025, a escola tem Fundamental, Médio e EJA." },
    { p: "Em quais turnos a escola funciona?", o: ["Só de manhã", "Manhã e tarde", "Manhã, tarde e noite"], c: 2, e: "Ela funciona nos três turnos, e a EJA atende quem estuda à noite." },
    { p: "Quantas matrículas a escola tinha no Censo Escolar 2025?", o: ["Cerca de 300", "Cerca de 1.860", "Cerca de 10.000"], c: 1, e: "Foram 1.862 matrículas, segundo dados do Inep reunidos pelo QEdu." },
    { p: "Quantos professores a escola tinha, segundo os dados do Inep?", o: ["12", "81", "300"], c: 1, e: "Eram 81 professores, segundo os dados do Inep reunidos pelo QEdu." },
    { p: "Quantos anos a escola completou em 2025?", o: ["59 anos", "75 anos", "100 anos"], c: 2, e: "Fundada em 1925, ela completou um século em 2025." },
    { p: "O que funciona hoje no antigo complexo da fábrica, além da escola?", o: ["Um shopping e um cinema", "O jornal Correio Popular e o almoxarifado da Prefeitura", "Um hospital e a rodoviária"], c: 1, e: "Três instituições dividem o antigo complexo: a escola, o Correio Popular e o almoxarifado central da Prefeitura." },
    { p: "Que rua, com calçamento original, faz parte do entorno protegido da escola?", o: ["Rua 7 de Setembro", "Rua 13 de Maio", "Rua Barão de Jaguara"], c: 0, e: "Um trecho da Rua 7 de Setembro, com o calçamento original, entrou no tombamento." },
    { p: "Por que, em 2018, uma obra na escola precisou de autorização do CONDEPACC?", o: ["Porque a escola era particular", "Porque o prédio é tombado", "Porque a obra era em outra cidade"], c: 1, e: "Num imóvel tombado, obras como a recuperação estrutural precisam ser autorizadas pelo conselho." },
    { p: "O que o CONDEPACC recomendou criar na escola ao tombar o prédio?", o: ["Programação cultural e painéis sobre a história do edifício", "Um estacionamento", "Uma fachada moderna de vidro"], c: 0, e: "Este site nasceu com o mesmo propósito: contar a história do prédio para quem estuda nele." },
    { p: "O que é o patrono de uma escola?", o: ["O diretor mais antigo", "O dono do prédio", "A pessoa homenageada que dá nome à escola"], c: 2, e: "O patrono desta escola é Dom Francisco de Campos Barreto." }
  ];
  const bancos = { historia: bancoPerguntas, escola: bancoEscola };
  let temaAtual = "historia";
  const TOTAL_Q = 5, LETRAS = ["A", "B", "C"];
  const embaralhar = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /* sorteio sem repetir: as perguntas que já saíram só voltam depois que
     todas as outras do banco tiverem aparecido (a memória dura entre visitas) */
  const chaveTema = t => t === "historia" ? "quizJaSairam" : "quizJaSairam_" + t;
  const lerSairam = t => { try { return new Set(JSON.parse(localStorage.getItem(chaveTema(t)) || "[]")); } catch { return new Set(); } };
  let jaSairam = lerSairam(temaAtual);
  const escolherPerguntas = () => {
    const banco = bancos[temaAtual];
    let novas = embaralhar(banco.filter(q => !jaSairam.has(q.p)));
    if (novas.length < TOTAL_Q) {
      const resto = embaralhar(banco.filter(q => !novas.includes(q)));
      jaSairam = new Set();
      novas = [...novas, ...resto.slice(0, TOTAL_Q - novas.length)];
    }
    const escolhidas = novas.slice(0, TOTAL_Q);
    escolhidas.forEach(q => jaSairam.add(q.p));
    try { localStorage.setItem(chaveTema(temaAtual), JSON.stringify([...jaSairam])); } catch { }
    return escolhidas;
  };
  const novaPartida = () => escolherPerguntas().map(q => {
    const ordem = embaralhar(q.o.map((_, i) => i));
    return { ...q, o: ordem.map(i => q.o[i]), c: ordem.indexOf(q.c) };
  });
  const quizCaixa = document.getElementById("quizCaixa");
  let perguntas = novaPartida(), qi = 0, acertos = 0, sequencia = 0, respostas = [];
  const animado = () => !reduzir && !calmo();

  const casulosHTML = () => `<div class="quiz-casulos" aria-hidden="true">${perguntas.map((_, i) =>
    `<span class="qc ${respostas[i] === true ? "ok" : respostas[i] === false ? "erro" : i === qi ? "atual" : ""}"><svg viewBox="0 0 20 28"><ellipse cx="10" cy="14" rx="8" ry="12"/><path d="M3.5 9c4 2 9 2 13 0M2.5 14c5 2 10 2 15 0M3.5 19c4 2 9 2 13 0"/></svg></span>`).join("")}</div>`;

  /* confete de fios de seda saindo do botão */
  const confete = (origem, quantos = 26) => {
    if (!animado()) return;
    const r = origem.getBoundingClientRect();
    const cores = ["#e8c987", "#f4ecdc", "#b8924a", "#c2405a", "#9cbf7a"];
    for (let i = 0; i < quantos; i++) {
      const f = document.createElement("i");
      f.className = "fio-confete";
      f.style.left = `${r.left + r.width * (0.2 + Math.random() * 0.6)}px`;
      f.style.top = `${r.top + r.height / 2}px`;
      f.style.background = cores[i % cores.length];
      document.body.append(f);
      const ang = -Math.PI / 2 + (Math.random() - 0.5) * 2.2, vel = 120 + Math.random() * 220;
      const dx = Math.cos(ang) * vel, dy = Math.sin(ang) * vel;
      f.animate([
        { transform: "translate(0,0) rotate(0deg)", opacity: 1 },
        { transform: `translate(${dx}px, ${dy}px) rotate(${Math.random() * 540 - 270}deg)`, opacity: 1, offset: 0.55 },
        { transform: `translate(${dx * 1.2}px, ${dy + 260}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }
      ], { duration: 1300 + Math.random() * 700, easing: "cubic-bezier(.2,.7,.4,1)" }).onfinish = () => f.remove();
    }
  };

  const responder = (b, q) => {
    if (b.disabled) return;
    const certo = +b.dataset.i === q.c;
    respostas[qi] = certo;
    if (certo) { acertos++; sequencia++; } else sequencia = 0;
    quizCaixa.querySelectorAll(".quiz-op").forEach(x => {
      x.disabled = true;
      if (+x.dataset.i === q.c) x.classList.add("certa");
      else if (x !== b) x.classList.add("apaga");
    });
    if (!certo) b.classList.add("errada");
    if (certo) confete(b);
    const elogios = ["Acertou!", "Mandou bem!", "Isso mesmo!", "Perfeito!"];
    const titulo = certo ? (sequencia >= 3 ? `${sequencia} seguidas! Que fio de memória!` : elogios[Math.floor(Math.random() * elogios.length)]) : "Quase! A resposta certa está em verde.";
    quizCaixa.querySelector(".quiz-casulos").outerHTML = casulosHTML();
    const exp = document.getElementById("quizExp");
    exp.innerHTML = `<b>${titulo}</b> ${q.e}<button class="quiz-prox" id="quizProx">${qi === perguntas.length - 1 ? "Ver meu resultado" : "Próxima pergunta"} <span aria-hidden="true">→</span></button>`;
    exp.classList.add("on", certo ? "boa" : "ruim");
    const prox = document.getElementById("quizProx");
    prox.focus({ preventScroll: true });
    prox.addEventListener("click", () => { qi++; mostrarPergunta(); });
  };

  const resultado = () => {
    const nivel = acertos === 5 ? { t: "Guardião da memória", m: "Você acertou tudo! A história da Dom Barreto está em boas mãos.", c: "ouro" }
      : acertos >= 3 ? { t: "Fio de prata", m: "Muito bem! Você conhece boa parte desta história.", c: "prata" }
      : { t: "Casulo em formação", m: "Todo fio começa pequeno. Que tal rever a linha do tempo e tentar de novo?", c: "bronze" };
    quizCaixa.innerHTML = `<div class="quiz-fim">
      <div class="medalha ${nivel.c}" aria-hidden="true"><svg viewBox="0 0 120 140"><path class="fita-m" d="M38 0h18l10 40H48ZM82 0H64L54 40h18Z"/><circle class="disco" cx="60" cy="86" r="44"/><circle cx="60" cy="86" r="35" class="aro"/><g class="casulo-m"><ellipse cx="60" cy="86" rx="14" ry="20"/><path d="M48 78c7 3 17 3 24 0M47 86c8 3 18 3 26 0M48 94c7 3 17 3 24 0"/></g></svg></div>
      <p class="quiz-nivel">${nivel.t}</p>
      <span class="quiz-placar"><b id="quizConta">0</b>/${perguntas.length}</span>
      <p>${nivel.m}</p>
      ${casulosHTML()}
      <button class="btn ouro" id="quizDenovo">Jogar de novo com outras perguntas</button></div>`;
    quizCaixa.scrollIntoView({ behavior: animado() ? "smooth" : "auto", block: "nearest" });
    const conta = document.getElementById("quizConta");
    if (animado()) { let n = 0; const t = setInterval(() => { conta.textContent = ++n > acertos ? acertos : n; if (n >= acertos) clearInterval(t); }, 260); }
    else conta.textContent = acertos;
    if (acertos >= 3) setTimeout(() => confete(quizCaixa.querySelector(".medalha"), acertos === 5 ? 60 : 30), 500);
    document.getElementById("quizDenovo").addEventListener("click", () => {
      perguntas = novaPartida(); qi = 0; acertos = 0; sequencia = 0; respostas = []; mostrarPergunta();
    });
  };

  const mostrarPergunta = () => {
    if (qi >= perguntas.length) { resultado(); return; }
    const q = perguntas[qi];
    quizCaixa.innerHTML = `
      ${casulosHTML()}
      <p class="quiz-n">Pergunta ${qi + 1} de ${perguntas.length}${sequencia >= 2 ? ` <span class="quiz-seq">${sequencia} seguidas</span>` : ""}</p>
      <h3 class="quiz-p">${q.p}</h3>
      <div class="quiz-ops">${q.o.map((o, i) => `<button class="quiz-op spot" data-i="${i}" style="--i:${i}"><span class="quiz-letra" aria-hidden="true">${LETRAS[i]}</span><span>${o}</span></button>`).join("")}</div>
      <p class="quiz-exp" id="quizExp"></p>
      <p class="quiz-dica">Dica: use as teclas A, B e C para responder.</p>`;
    quizCaixa.classList.remove("entra"); void quizCaixa.offsetWidth; quizCaixa.classList.add("entra");
    quizCaixa.querySelectorAll(".quiz-op").forEach(b => b.addEventListener("click", () => responder(b, q)));
  };
  /* teclado: A, B, C respondem quando o quiz está na tela */
  let quizNaTela = false;
  new IntersectionObserver(e => { quizNaTela = e[0].isIntersecting; }, { threshold: 0.4 }).observe(quizCaixa);
  addEventListener("keydown", e => {
    if (!quizNaTela || e.ctrlKey || e.metaKey || e.altKey || /input|textarea/i.test(e.target.tagName)) return;
    const i = LETRAS.indexOf(e.key.toUpperCase());
    const b = i >= 0 && quizCaixa.querySelector(`.quiz-op[data-i="${i}"]`);
    if (b && !b.disabled) { e.preventDefault(); b.click(); }
  });
  /* botões para escolher o quiz: História e seda ou A escola */
  const temas = document.querySelectorAll(".quiz-tema");
  temas.forEach(b => b.addEventListener("click", () => {
    if (b.dataset.banco === temaAtual || !bancos[b.dataset.banco]) return;
    temaAtual = b.dataset.banco;
    temas.forEach(x => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); });
    jaSairam = lerSairam(temaAtual);
    perguntas = novaPartida(); qi = 0; acertos = 0; sequencia = 0; respostas = []; mostrarPergunta();
  }));
  mostrarPergunta();

  /* ===== Copiar o e-mail da escola =====
     Um clique copia o endereço e mostra um aviso rápido na tela. */
  const aviso = document.createElement("div");
  aviso.className = "aviso"; aviso.setAttribute("role", "status");
  document.body.append(aviso);
  let avisoTempo;
  const mostrarAviso = txt => {
    aviso.textContent = txt; aviso.classList.add("on");
    clearTimeout(avisoTempo); avisoTempo = setTimeout(() => aviso.classList.remove("on"), 2200);
  };
  document.querySelectorAll("[data-copiar]").forEach(b => b.addEventListener("click", async () => {
    const txt = b.dataset.copiar;
    try { await navigator.clipboard.writeText(txt); }
    catch { const t = document.createElement("textarea"); t.value = txt; document.body.append(t); t.select(); document.execCommand("copy"); t.remove(); }
    b.textContent = "Copiado ✓"; b.classList.add("ok");
    mostrarAviso("E-mail copiado! É só colar no seu aplicativo de e-mail.");
    setTimeout(() => { b.textContent = "Copiar"; b.classList.remove("ok"); }, 2200);
  }));

  /* ===== Maquete 3D do prédio tombado =====
     Feita só com CSS 3D (sem bibliotecas). Cada quadro do tombamento leva a
     câmera até a parte protegida, que se acende em dourado, e carimba o quadro. */
  const mqCena = document.getElementById("mqCena");
  const maquete = document.getElementById("maquete");
  if (mqCena) {
    const jan = n => Array.from({ length: n }, () => "<i></i>").join("");
    mqCena.innerHTML = `
      <div class="mq-chao p-entorno"></div>
      <div class="mq-rua p-entorno"><span>Rua 7 de Setembro</span></div>
      <div class="mq-piso p-interiores"></div>
      <div class="mq-laje p-interiores"></div>
      <div class="mq-escada p-interiores"></div>
      <div class="mq-face mq-frente p-fachadas"><span class="mq-plat">EE DOM BARRETO</span><div class="mq-jan j6">${jan(12)}</div><span class="mq-porta"></span></div>
      <div class="mq-face mq-fundo p-fachadas"><div class="mq-jan j6">${jan(12)}</div></div>
      <div class="mq-face mq-lado mq-esq p-fachadas"><div class="mq-jan j3">${jan(6)}</div></div>
      <div class="mq-face mq-lado mq-dir p-fachadas"><div class="mq-jan j3">${jan(6)}</div></div>
      <div class="mq-telhado mq-tf p-coberturas"></div>
      <div class="mq-telhado mq-tt p-coberturas"></div>
      <div class="mq-oitao mq-oe p-coberturas"></div>
      <div class="mq-oitao mq-od p-coberturas"></div>
      ${[[-215, -70], [215, 30], [-190, 120], [190, -110]].map(([x, z], i) =>
        `<div class="mq-arv p-amoreiras" style="--x:${x}px;--z:${z}px;--d:${i * -.7}s"><i></i><i></i></div>`).join("")}`;
    const vistas = {
      geral: { rx: -24, ry: -32, s: 1 },
      fachadas: { rx: -10, ry: -18, s: 1.12 },
      interiores: { rx: -34, ry: -24, s: 1.18 },
      coberturas: { rx: -58, ry: -38, s: 1.05 },
      entorno: { rx: -62, ry: -8, s: .86 },
      amoreiras: { rx: -22, ry: 38, s: .95 }
    };
    let rx = vistas.geral.rx, ry = vistas.geral.ry, sc = 1, alvo = { ...vistas.geral }, girando = null, ocioso = true, tempo = 0, laco = false, ultimoT = performance.now();
    let base = 1;
    const ajustar = () => { base = Math.min(1, maquete.clientWidth / 720); };
    ajustar(); addEventListener("resize", ajustar);
    const passo = agora => {
      const dt = Math.min((agora - ultimoT) / 1000, .05); ultimoT = agora; tempo += dt;
      const parado = reduzir || calmo();
      let ary = alvo.ry;
      if (ocioso && !girando && !parado) ary += Math.sin(tempo * .4) * 14;
      const f = parado ? 1 : 1 - Math.exp(-4 * dt);
      if (!girando) { rx += (alvo.rx - rx) * f; ry += (ary - ry) * f; }
      sc += (alvo.s - sc) * f;
      mqCena.style.transform = `translateY(60px) scale(${(sc * base).toFixed(3)}) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      if (laco) requestAnimationFrame(passo);
    };
    new IntersectionObserver(e => {
      laco = e[0].isIntersecting;
      if (laco) { ultimoT = performance.now(); requestAnimationFrame(passo); }
    }).observe(maquete);
    /* arrastar para girar */
    maquete.addEventListener("pointerdown", e => { girando = { x: e.clientX, y: e.clientY, rx, ry }; maquete.setPointerCapture(e.pointerId); maquete.classList.add("arrastando"); });
    maquete.addEventListener("pointermove", e => {
      if (!girando) return;
      ry = girando.ry + (e.clientX - girando.x) * .35;
      rx = Math.max(-80, Math.min(-4, girando.rx - (e.clientY - girando.y) * .25));
    });
    const soltar = () => { if (!girando) return; girando = null; maquete.classList.remove("arrastando"); alvo = { ...alvo, rx, ry }; ocioso = false; };
    maquete.addEventListener("pointerup", soltar); maquete.addEventListener("pointercancel", soltar);

    /* quadros do tombamento: clicar foca a parte na maquete e carimba */
    const quadros = [...document.querySelectorAll(".bento-item[data-parte]")];
    const legenda = document.getElementById("mqLegenda");
    const legendaInicial = legenda.innerHTML;
    quadros.forEach(q => {
      q.setAttribute("role", "button"); q.tabIndex = 0; q.setAttribute("aria-pressed", "false");
      q.insertAdjacentHTML("beforeend", `<span class="selo" aria-hidden="true"><svg viewBox="0 0 120 120"><defs><path id="seloArco${q.dataset.parte}" d="M60 60m-42 0a42 42 0 1 1 84 0a42 42 0 1 1-84 0"/></defs><circle cx="60" cy="60" r="54"/><circle cx="60" cy="60" r="34"/><text><textPath href="#seloArco${q.dataset.parte}" startOffset="0">CONDEPACC · CAMPINAS · 2010 ·</textPath></text><text class="selo-meio" x="60" y="66" text-anchor="middle">TOMBADO</text></svg></span>`);
      const ativar = () => {
        const ja = q.classList.contains("ativo");
        quadros.forEach(o => { o.classList.remove("ativo"); o.setAttribute("aria-pressed", "false"); });
        if (ja) {
          maquete.dataset.parte = "geral"; alvo = { ...vistas.geral }; ocioso = true; legenda.innerHTML = legendaInicial; return;
        }
        q.classList.add("ativo"); q.setAttribute("aria-pressed", "true");
        maquete.dataset.parte = q.dataset.parte; alvo = { ...vistas[q.dataset.parte] }; ocioso = false;
        legenda.innerHTML = `<b>${q.querySelector("b").textContent}</b><span>${q.querySelector("span").textContent}</span>`;
        if (innerWidth < 900) maquete.scrollIntoView({ behavior: reduzir || calmo() ? "auto" : "smooth", block: "center" });
      };
      q.addEventListener("click", ativar);
      q.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ativar(); } });
    });
  }

  /* ===== Títulos que se montam letra por letra (inspirado no SplitText do GSAP) =====
     Cada letra vira um <span>. Quando o título entra na tela, as letras sobem
     uma depois da outra, saindo de um leve desfoque. */
  document.querySelectorAll("h2.dividir").forEach(h2 => {
    const texto = h2.textContent.trim();
    h2.setAttribute("aria-label", texto);
    let n = 0;
    h2.innerHTML = texto.split(" ").map(palavra =>
      `<span class="pal" aria-hidden="true">${[...palavra].map(ch => `<span class="letra" style="--i:${n++}">${ch}</span>`).join("")}</span>`
    ).join(" ");
    new IntersectionObserver((ents, ob) => {
      if (ents[0].isIntersecting) { h2.classList.add("on"); ob.disconnect(); }
    }, { threshold: 0.4 }).observe(h2);
  });

  /* ===== Costura de seda sob os títulos =====
     Um fio dourado é "bordado" ponto a ponto embaixo de cada título quando ele
     aparece. Uma agulha corre na frente do fio (getPointAtLength, como no
     MotionPath do GSAP). No modo calmo a costura já aparece pronta. */
  document.querySelectorAll("h2.dividir").forEach((h2, k) => {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", "costura");
    svg.setAttribute("viewBox", "0 0 320 24");
    svg.setAttribute("aria-hidden", "true");
    const fase = k % 2 ? -1 : 1;
    const d = `M4 12 C 50 ${12 - 9 * fase}, 90 ${12 + 9 * fase}, 140 12 S 230 ${12 - 9 * fase}, 316 12`;
    const id = `costuraMasc${k}`;
    svg.innerHTML = `<defs><mask id="${id}"><path class="cos-rev" d="${d}" stroke="#fff" stroke-width="8" fill="none"/></mask></defs>
      <path class="cos-sombra" d="${d}"/><path class="cos-pontos" d="${d}" mask="url(#${id})"/>
      <g class="cos-agulha"><line x1="-9" y1="0" x2="7" y2="0"/><circle cx="-6" cy="0" r="1.6"/></g>`;
    h2.after(svg);
    const rev = svg.querySelector(".cos-rev"), ag = svg.querySelector(".cos-agulha");
    const total = rev.getTotalLength();
    rev.style.strokeDasharray = total;
    const pronto = () => { rev.style.strokeDashoffset = 0; ag.style.opacity = 0; };
    if (reduzir || calmo()) { pronto(); return; }
    rev.style.strokeDashoffset = total;
    new IntersectionObserver((ents, ob) => {
      if (!ents[0].isIntersecting) return;
      ob.disconnect();
      const t0 = performance.now(), dur = 1500;
      const passo = agora => {
        if (calmo()) { pronto(); return; }
        const t = Math.min(1, (agora - t0) / dur), e = 1 - Math.pow(1 - t, 3);
        rev.style.strokeDashoffset = total * (1 - e);
        const a = rev.getPointAtLength(total * e), b = rev.getPointAtLength(Math.min(total, total * e + 2));
        const ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
        ag.setAttribute("transform", `translate(${a.x} ${a.y}) rotate(${ang})`);
        ag.style.opacity = t < 0.92 ? 1 : (1 - t) / 0.08;
        if (t < 1) requestAnimationFrame(passo);
      };
      setTimeout(() => requestAnimationFrame(passo), 350);
    }, { threshold: 0.6 }).observe(h2);
  });

  /* ===== Cartões com luz que segue o mouse (Spotlight Card, 21st.dev) =====
     O CSS desenha um brilho dourado na posição guardada em --mx e --my. */
  glosGrade.querySelectorAll(".carta-frente").forEach(f => f.classList.add("spot"));
  document.addEventListener("pointermove", e => {
    const alvo = e.target.closest && e.target.closest(".spot");
    if (!alvo) return;
    const r = alvo.getBoundingClientRect();
    alvo.style.setProperty("--mx", `${e.clientX - r.left}px`);
    alvo.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, { passive: true });

  /* ===== Lâmpada que acende sobre o patrono (Lamp Effect, Aceternity) ===== */
  const secPatrono = document.getElementById("patrono");
  new IntersectionObserver((ents, ob) => {
    if (ents[0].isIntersecting) { secPatrono.classList.add("acesa"); ob.disconnect(); }
  }, { threshold: 0.3 }).observe(secPatrono);

  /* ===== Botão voltar ao topo com anel de progresso (estilo Uiverse) ===== */
  const topoBtn = document.getElementById("topoBtn");
  const anelProg = document.getElementById("anelProg");
  const atualizarTopo = () => {
    const total = document.documentElement.scrollHeight - innerHeight;
    const p = total > 0 ? scrollY / total : 0;
    anelProg.style.strokeDashoffset = String(1 - p);
    topoBtn.classList.toggle("visivel", scrollY > innerHeight * 0.8);
  };
  addEventListener("scroll", atualizarTopo, { passive: true });
  atualizarTopo();

  /* ===== Palavra que se alterna na abertura (Word Rotate, Magic UI) ===== */
  const gira = document.getElementById("gira");
  const palavras = ["memória", "patrimônio", "aprendizado", "comunidade"];
  let iPal = 0;
  setInterval(() => {
    if (reduzir || calmo()) return;
    iPal = (iPal + 1) % palavras.length;
    const velha = gira.querySelector(".gira-p");
    const nova = document.createElement("span");
    nova.className = "gira-p entra";
    nova.textContent = palavras[iPal];
    velha.classList.add("sai");
    gira.append(nova);
    setTimeout(() => velha.remove(), 600);
    requestAnimationFrame(() => requestAnimationFrame(() => nova.classList.remove("entra")));
  }, 2600);

  /* ===== Lagarta que percorre o fio do ciclo (MotionPath, GSAP) =====
     getPointAtLength() devolve o ponto do caminho SVG em cada distância;
     a lagarta é posicionada nesse ponto e girada na direção da curva. */
  const viajante = document.getElementById("viajante");
  const svgFio = cicloFio.ownerSVGElement;
  const moverViajante = () => {
    if (getComputedStyle(svgFio).display === "none") { viajante.style.display = "none"; return; }
    viajante.style.display = "";
    const r = cicloSec.getBoundingClientRect();
    const p = Math.min(Math.max((innerHeight * 0.85 - r.top) / (r.height * 1.1), 0), 1);
    const total = cicloFio.getTotalLength();
    const a = cicloFio.getPointAtLength(total * p), b = cicloFio.getPointAtLength(Math.min(total, total * p + 2));
    const caixa = svgFio.getBoundingClientRect(), base = viajante.offsetParent.getBoundingClientRect();
    const sx = caixa.width / 1000, sy = caixa.height / 60;
    const x = caixa.left - base.left + a.x * sx, y = caixa.top - base.top + a.y * sy;
    const ang = Math.atan2((b.y - a.y) * sy, (b.x - a.x) * sx) * 180 / Math.PI;
    viajante.style.transform = `translate(${x - 18}px, ${y - 14}px) rotate(${ang}deg)`;
    viajante.style.opacity = p > 0.02 ? 1 : 0;
  };
  addEventListener("scroll", moverViajante, { passive: true });
  addEventListener("resize", moverViajante);
  moverViajante();

  /* ===== Fontes: destaque que desliza entre os cartões (Card Hover Effect, Aceternity) ===== */
  const fontesGrade = document.getElementById("refs");
  const fontesLuz = document.getElementById("fontesLuz");
  fontesGrade.querySelectorAll(".fonte-card").forEach(c => {
    c.addEventListener("pointerenter", () => {
      fontesLuz.style.width = c.offsetWidth + "px";
      fontesLuz.style.height = c.offsetHeight + "px";
      fontesLuz.style.transform = `translate(${c.offsetLeft}px, ${c.offsetTop}px)`;
      fontesLuz.classList.add("on");
    });
  });
  fontesGrade.addEventListener("pointerleave", () => fontesLuz.classList.remove("on"));

  /* ===== Letreiro gigante do rodapé (estilo Awwwards) ===== */
  const letreiro = document.getElementById("letreiro");
  letreiro.innerHTML = [...letreiro.textContent].map((ch, i) =>
    `<span aria-hidden="true" style="--i:${i}">${ch === " " ? "&nbsp;" : ch}</span>`).join("");
  new IntersectionObserver((ents, ob) => {
    if (ents[0].isIntersecting) { letreiro.classList.add("on"); ob.disconnect(); }
  }, { threshold: 0.3 }).observe(letreiro);

  /* ===== Interruptor "Modo calmo" (estilo Uiverse) =====
     Desliga as animações para quem prefere uma leitura tranquila.
     A escolha fica guardada no navegador para a próxima visita. */
  const chaveCalmo = document.getElementById("modoCalmo");
  try { chaveCalmo.checked = localStorage.getItem("modoCalmo") === "1"; } catch (e) {}
  const aplicarCalmo = () => {
    document.documentElement.classList.toggle("calmo", chaveCalmo.checked);
    try { localStorage.setItem("modoCalmo", chaveCalmo.checked ? "1" : "0"); } catch (e) {}
    if (!chaveCalmo.checked && typeof iniciarSedaGlobal === "function") iniciarSedaGlobal();
  };
  chaveCalmo.addEventListener("change", aplicarCalmo);
  aplicarCalmo();

  /* ===== Inspirado no site do Lando Norris ===== */

  /* Curvas topográficas de fundo: cada linha é um círculo deformado por ondas
     (soma de senos), como as curvas de nível de um mapa ou fios de seda. */
  const curvaFechada = (cx, cy, raio, semente) => {
    const pts = [];
    for (let k = 0; k <= 64; k++) {
      const t = k / 64 * Math.PI * 2;
      const r = raio * (1 + 0.12 * Math.sin(3 * t + semente) + 0.07 * Math.sin(5 * t - semente * 1.7) + 0.04 * Math.sin(9 * t + semente * 0.5));
      pts.push([cx + Math.cos(t) * r * 1.4, cy + Math.sin(t) * r]);
    }
    return "M" + pts.map(p => p.map(n => n.toFixed(1)).join(" ")).join("L") + "Z";
  };
  document.querySelectorAll(".curvas-bg").forEach((sec, n) => {
    const centros = [[n % 2 ? 900 : 150, 120], [n % 2 ? 120 : 880, 520]];
    let d = "";
    centros.forEach(([cx, cy], c) => {
      for (let i = 1; i <= 9; i++) d += curvaFechada(cx, cy, i * 38, n * 1.3 + c * 2 + i * 0.35);
    });
    sec.insertAdjacentHTML("afterbegin",
      `<svg class="curvas" viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="${d}"/></svg>`);
  });

  /* Manifesto: as palavras acendem com a rolagem e o rabisco se desenha */
  const manifesto = document.getElementById("manifesto");
  new IntersectionObserver((ents, ob) => {
    if (ents[0].isIntersecting) { manifesto.classList.add("on"); ob.disconnect(); }
  }, { threshold: 0.5 }).observe(manifesto);

  /* Álbum do acervo: cada item anda numa velocidade diferente (parallax) */
  const itensAlbum = [...galeria.querySelectorAll(".item-album")];
  /* etiqueta da gaveta: conta sozinha quantos documentos e fotos há no acervo */
  const nDocs = galeria.querySelectorAll(".recorte").length, nFotos = galeria.querySelectorAll(".foto-card").length;
  const contaGaveta = document.getElementById("gavetaConta");
  if (contaGaveta) contaGaveta.textContent = `${nDocs} documentos · ${nFotos} ${nFotos === 1 ? "fotografia" : "fotografias"}`;
  /* os itens caem na mesa um de cada vez quando o acervo aparece */
  itensAlbum.forEach((it, i) => it.style.setProperty("--o", i));
  new IntersectionObserver((ents, ob) => {
    if (!ents[0].isIntersecting) return;
    galeria.classList.add("pousou"); ob.disconnect();
  }, { threshold: 0.12 }).observe(galeria);
  /* lupa de arquivista: amplia a foto onde o mouse passa */
  galeria.querySelectorAll(".foto-moldura").forEach(m => {
    const img = m.querySelector("img"), lupa = m.querySelector(".lupa");
    m.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse" || reduzir || calmo() || !img.complete) return;
      const r = m.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, z = 2.4;
      lupa.style.backgroundImage = `url("${img.currentSrc || img.src}")`;
      lupa.style.backgroundSize = `${r.width * z}px ${r.height * z}px`;
      lupa.style.backgroundPosition = `${-(x * z - 70)}px ${-(y * z - 70)}px`;
      lupa.style.transform = `translate(${x - 70}px, ${y - 70}px)`;
      m.classList.add("com-lupa");
    });
    m.addEventListener("pointerleave", () => m.classList.remove("com-lupa"));
  });
  const albumAtivo = () => matchMedia("(min-width: 900px)").matches;
  const moverAlbum = () => {
    if (!albumAtivo() || reduzir || calmo()) { itensAlbum.forEach(i => { i.style.translate = ""; }); return; }
    const r = galeria.getBoundingClientRect();
    const meio = r.top + r.height / 2 - innerHeight / 2;
    itensAlbum.forEach(i => { i.style.translate = `0 ${(-meio * +i.dataset.vel).toFixed(1)}px`; });
  };
  addEventListener("scroll", moverAlbum, { passive: true });
  addEventListener("resize", moverAlbum);
  moverAlbum();

  /* ===== Audioguia: lê a seção em voz alta, como nos museus =====
     Usa a voz do próprio navegador (SpeechSynthesis), em português do Brasil.
     Se o navegador não tiver esse recurso, os botões somem. */
  const botoesOuvir = [...document.querySelectorAll(".ouvir")];
  if (!("speechSynthesis" in window)) {
    botoesOuvir.forEach(b => b.remove());
  } else {
    let tocando = null;
    const escolherVoz = () => speechSynthesis.getVoices().find(v => /pt[-_]BR/i.test(v.lang)) || speechSynthesis.getVoices().find(v => /^pt/i.test(v.lang));
    const pular = el => el.closest("script, style, svg, button, nav, [aria-hidden='true'], .ficha, .gal-ctrl, .fonte-ir, .legenda, .eras");
    const textoDaSecao = sec => {
      const partes = [];
      const percorrer = document.createTreeWalker(sec, NodeFilter.SHOW_TEXT);
      while (percorrer.nextNode()) {
        const no = percorrer.currentNode, pai = no.parentElement;
        if (!pai || pai.closest(".caixa") || pular(pai)) continue;
        const t = no.textContent.replace(/\s+/g, " ").trim();
        if (t) partes.push(t);
      }
      let texto = partes.join(" ").replace(/\s*·\s*/g, ", ").replace(/\s+([.,;:])/g, "$1");
      if (sec.id === "linha" && typeof ativo === "number" && ativo >= 0) {
        texto += `. Livro aberto agora: ${marcos[ativo].ano}, ${marcos[ativo].titulo}. ${marcos[ativo].detalhe}`;
      }
      const tit = sec.querySelector("h2.dividir");
      return (tit ? tit.getAttribute("aria-label") + ". " : "") + texto;
    };
    const parar = () => {
      speechSynthesis.cancel();
      if (tocando) { tocando.classList.remove("tocando"); tocando.setAttribute("aria-pressed", "false"); tocando.querySelector("span").textContent = "Ouvir"; }
      tocando = null;
    };
    botoesOuvir.forEach(b => b.addEventListener("click", () => {
      const era = tocando === b;
      parar();
      if (era) return;
      const fala = new SpeechSynthesisUtterance(textoDaSecao(b.closest("section")));
      fala.lang = "pt-BR";
      const voz = escolherVoz();
      if (voz) fala.voice = voz;
      fala.rate = 0.98;
      fala.onend = fala.onerror = () => { if (tocando === b) parar(); };
      tocando = b;
      b.classList.add("tocando");
      b.setAttribute("aria-pressed", "true");
      b.querySelector("span").textContent = "Parar";
      speechSynthesis.speak(fala);
    }));
    addEventListener("pagehide", parar);
  }

  /* ===== Fio de seda que segue o mouse =====
     Física de corda (integração de Verlet): uma ponta segue o cursor e os
     outros pontos são puxados por ela, mantendo sempre a mesma distância. */
  if (matchMedia("(pointer: fine)").matches && !reduzir) {
    const tela = document.createElement("canvas");
    tela.className = "fio-cursor";
    tela.setAttribute("aria-hidden", "true");
    document.body.append(tela);
    const ctx = tela.getContext("2d");
    const N_PTS = 26, PASSO = 9;
    let alvoX = innerWidth / 2, alvoY = innerHeight / 2, ativoFio = false, parado = 0;
    const pts = Array.from({ length: N_PTS }, () => ({ x: alvoX, y: alvoY, ox: alvoX, oy: alvoY }));
    const ajustar = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const W = document.documentElement.clientWidth, H = document.documentElement.clientHeight;
      tela.width = Math.round(W * dpr); tela.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    ajustar();
    addEventListener("resize", ajustar);
    const passoFisica = () => {
      pts[0].x = alvoX; pts[0].y = alvoY;
      for (let i = 1; i < N_PTS; i++) {
        const p = pts[i], vx = (p.x - p.ox) * 0.9, vy = (p.y - p.oy) * 0.9;
        p.ox = p.x; p.oy = p.y;
        p.x += vx; p.y += vy + 0.35; // um pouco de gravidade
      }
      for (let k = 0; k < 4; k++) {
        for (let i = 1; i < N_PTS; i++) {
          const a = pts[i - 1], b = pts[i];
          const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
          const dif = (d - PASSO) / d;
          if (i === 1) { b.x -= dx * dif; b.y -= dy * dif; }
          else { a.x += dx * dif * 0.5; a.y += dy * dif * 0.5; b.x -= dx * dif * 0.5; b.y -= dy * dif * 0.5; }
        }
      }
    };
    /* apaga a tela inteira em pixels reais (sem depender da escala) */
    const limparFio = () => {
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, tela.width, tela.height);
      ctx.restore();
    };
    /* desenha o fio sem "shadowBlur" (o brilho é uma segunda linha mais larga e
       transparente): o shadowBlur deixava restos de quadros antigos no Chrome */
    const desenharFio = () => {
      limparFio();
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      for (let i = 1; i < N_PTS; i++) {
        const a = pts[i - 1], b = pts[i], t = i / N_PTS;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
        ctx.lineWidth = 7 * (1 - t) + 1;
        ctx.strokeStyle = `rgba(232, 201, 135, ${0.16 * (1 - t)})`;
        ctx.stroke();
        ctx.lineWidth = 2.6 * (1 - t) + 0.4;
        ctx.strokeStyle = `rgba(214, 178, 104, ${0.9 * (1 - t)})`;
        ctx.stroke();
      }
    };
    const laco = () => {
      if (calmo() || document.documentElement.classList.contains("travado")) { limparFio(); ativoFio = false; return; }
      passoFisica();
      desenharFio();
      const cauda = pts[N_PTS - 1];
      const movimento = Math.abs(cauda.x - cauda.ox) + Math.abs(cauda.y - cauda.oy);
      parado = movimento < 0.05 ? parado + 1 : 0;
      if (parado < 60) requestAnimationFrame(laco); else ativoFio = false;
    };
    addEventListener("pointermove", e => {
      alvoX = e.clientX; alvoY = e.clientY;
      if (!ativoFio) { ativoFio = true; parado = 0; requestAnimationFrame(laco); }
    }, { passive: true });
  }

  /* ===== Fitas de seda entre as seções =====
     No topo de cada seção, uma onda com a cor da seção anterior "pendura"
     sobre a nova, com um fio dourado na crista. Ela ondula devagar e se
     agita conforme a velocidade da rolagem. */
  const ordem = [...document.querySelectorAll("main > section")].filter(s => s.id !== "revela" && s.id !== "inicio");
  const corDe = s => getComputedStyle(s).backgroundColor;
  const fitas = [];
  ordem.forEach(sec => {
    let ant = sec.previousElementSibling;
    while (ant && ant.tagName !== "SECTION") ant = ant.previousElementSibling;
    if (!ant || corDe(ant) === corDe(sec)) return;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "fita");
    svg.setAttribute("viewBox", "0 0 1200 70");
    svg.setAttribute("preserveAspectRatio", "none");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = `<path class="fita-fundo" fill="${corDe(ant)}"/><path class="fita-fio" fill="none"/>`;
    sec.prepend(svg);
    fitas.push({ sec, svg, fundo: svg.firstChild, fio: svg.lastChild, fase: Math.random() * 6, visivel: false });
  });
  let agito = 0, ultimoY = scrollY, fitasRodando = false;
  const onda = (f, t) => {
    const amp = 14 + Math.min(agito, 34);
    let topo = "", crista = "";
    for (let x = 0; x <= 1200; x += 40) {
      const y = 26 + Math.sin(x / 170 + t * 0.9 + f.fase) * amp * 0.6 + Math.sin(x / 90 - t * 1.4 + f.fase) * amp * 0.25;
      topo += `${x === 0 ? "M" : "L"}${x} ${y.toFixed(1)}`;
      crista += `${x === 0 ? "M" : "L"}${x} ${(y + 1).toFixed(1)}`;
    }
    f.fundo.setAttribute("d", `M0 0 ${topo.replace(/^M/, "L")} L1200 0 Z`);
    f.fio.setAttribute("d", crista);
  };
  const obsFitas = new IntersectionObserver(ents => {
    ents.forEach(en => { const f = fitas.find(x => x.svg === en.target); if (f) f.visivel = en.isIntersecting; });
    iniciarFitas();
  });
  fitas.forEach(f => obsFitas.observe(f.svg));
  const quadroFitas = agora => {
    const dy = Math.abs(scrollY - ultimoY); ultimoY = scrollY;
    agito = agito * 0.92 + dy * 0.35;
    const t = (reduzir || calmo()) ? 0 : agora / 1000;
    let algum = false;
    fitas.forEach(f => { if (f.visivel) { onda(f, t); algum = true; } });
    if (algum && !reduzir && !calmo()) requestAnimationFrame(quadroFitas); else fitasRodando = false;
  };
  function iniciarFitas() { if (!fitasRodando) { fitasRodando = true; requestAnimationFrame(quadroFitas); } }
  fitas.forEach(f => onda(f, 0));

  /* ===== Cursor personalizado ===== */
  const cursor = document.getElementById("cursor");
  if (matchMedia("(pointer: fine)").matches && !reduzir) {
    let cx = 0, cy = 0, mx = 0, my = 0;
    addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; cursor.classList.add("vivo"); });
    const segue = () => {
      cx += (mx - cx) * 0.18; cy += (my - cy) * 0.18;
      cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      requestAnimationFrame(segue);
    };
    segue();
    document.querySelectorAll("a, button, .foto-card").forEach(el => {
      el.addEventListener("mouseenter", () => cursor.classList.add("grande"));
      el.addEventListener("mouseleave", () => cursor.classList.remove("grande"));
    });
  } else {
    cursor.remove();
  }

  /* ===== Ilustração em 3D: as camadas se movem com o mouse =====
     Cada camada (fundo, prédio, frente) anda uma distância diferente,
     criando a sensação de profundidade. O cartão inteiro também inclina. */
  const cena = document.getElementById("cena");
  const camadas = [
    { el: cena.querySelector(".c-fundo"), z: 6 },
    { el: cena.querySelector(".c-meio"), z: 16 },
    { el: cena.querySelector(".c-frente"), z: 30 }
  ];
  const brilho = cena.querySelector(".brilho");
  let alvoCx = 0, alvoCy = 0, cxA = 0, cyA = 0, cenaRodando = false;
  const animarCena = () => {
    cxA += (alvoCx - cxA) * 0.08; cyA += (alvoCy - cyA) * 0.08;
    cena.style.transform = `rotateY(${cxA * 10}deg) rotateX(${-cyA * 8}deg)`;
    camadas.forEach(c => { c.el.style.transform = `translate3d(${-cxA * c.z}px, ${-cyA * c.z}px, 0) scale(1.06)`; });
    brilho.style.background = `radial-gradient(circle at ${50 + cxA * 40}% ${40 + cyA * 40}%, rgba(232,201,135,.22), transparent 55%)`;
    if (Math.abs(alvoCx - cxA) > 0.001 || Math.abs(alvoCy - cyA) > 0.001) requestAnimationFrame(animarCena);
    else cenaRodando = false;
  };
  const moverCena = (x, y) => {
    if (calmo()) { x = 0; y = 0; }
    alvoCx = x; alvoCy = y;
    if (!cenaRodando) { cenaRodando = true; requestAnimationFrame(animarCena); }
  };
  if (!reduzir) {
    cena.addEventListener("pointermove", e => {
      const r = cena.getBoundingClientRect();
      moverCena((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
    });
    cena.addEventListener("pointerleave", () => moverCena(0, 0));
    // no celular, sem mouse: a cena balança devagar sozinha
    if (!matchMedia("(pointer: fine)").matches) {
      const balanco = t => { moverCena(Math.sin(t / 2200) * 0.3, Math.cos(t / 2800) * 0.2); requestAnimationFrame(balanco); };
      requestAnimationFrame(balanco);
    }
  }

  /* ===== Fundo de seda (WebGL) =====
     Um "shader" calcula a cor de cada pixel: dobras de tecido que ondulam
     com o tempo, iluminadas por uma luz dourada. Se o navegador não tiver
     WebGL, o fundo verde normal da página continua aparecendo. */
  const tela = document.getElementById("sedaFundo");
  const gl = tela.getContext("webgl", { antialias: false, alpha: false });
  if (gl) {
    const vert = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
    const frag = `
      precision mediump float;
      uniform vec2 r; uniform float t; uniform vec2 m;
      float dobra(vec2 p){
        float v = sin(p.x*1.5 + t*.30 + sin(p.y*1.1 + t*.20)*1.5);
        v += .6*sin(p.y*2.2 - t*.22 + sin(p.x*1.7 - t*.26)*1.3);
        v += .3*sin((p.x+p.y)*3.0 + t*.35);
        return v;
      }
      void main(){
        vec2 uv = gl_FragCoord.xy / r;
        vec2 p = (gl_FragCoord.xy - .5*r) / r.y * 2.2 + (m - .5) * .35;
        float e = .004, h = dobra(p);
        vec2 g = vec2(dobra(p+vec2(e,0.)) - h, dobra(p+vec2(0.,e)) - h) / e;
        vec3 n = normalize(vec3(-g*.32, 1.));
        vec3 l = normalize(vec3(-.45, .55, .7));
        float dif = clamp(dot(n,l), 0., 1.);
        float bri = pow(clamp(dot(reflect(-l,n), vec3(0.,0.,1.)), 0., 1.), 22.);
        vec3 cor = mix(vec3(.06,.13,.10), vec3(.15,.28,.22), dif);
        cor += vec3(.91,.79,.53) * bri * .28;
        cor *= mix(.72, 1., smoothstep(.15, .7, uv.x));
        cor *= .65 + .35 * smoothstep(1.3, .2, length(uv - vec2(.35,.55)));
        gl_FragColor = vec4(cor, 1.);
      }`;
    const compilar = (tipo, src) => { const sh = gl.createShader(tipo); gl.shaderSource(sh, src); gl.compileShader(sh); return sh; };
    const prog = gl.createProgram();
    gl.attachShader(prog, compilar(gl.VERTEX_SHADER, vert));
    gl.attachShader(prog, compilar(gl.FRAGMENT_SHADER, frag));
    gl.linkProgram(prog);
    if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, "p");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const uR = gl.getUniformLocation(prog, "r"), uT = gl.getUniformLocation(prog, "t"), uM = gl.getUniformLocation(prog, "m");
      let mX = .5, mY = .5, sX = .5, sY = .5, heroVisivel = true, sedaRodando = false;
      const escala = 0.6; // desenha em resolução menor para ficar leve
      const ajustar = () => {
        tela.width = Math.round(tela.clientWidth * escala);
        tela.height = Math.round(tela.clientHeight * escala);
        gl.viewport(0, 0, tela.width, tela.height);
      };
      ajustar();
      addEventListener("resize", ajustar);
      addEventListener("pointermove", e => { mX = e.clientX / innerWidth; mY = 1 - e.clientY / innerHeight; }, { passive: true });
      new IntersectionObserver(ents => { heroVisivel = ents[0].isIntersecting; if (heroVisivel) iniciarSeda(); }).observe(tela);
      const desenhar = agora => {
        sX += (mX - sX) * .04; sY += (mY - sY) * .04;
        gl.uniform2f(uR, tela.width, tela.height);
        gl.uniform1f(uT, reduzir ? 8 : agora / 1000);
        gl.uniform2f(uM, sX, sY);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        if (heroVisivel && !reduzir && !calmo()) requestAnimationFrame(desenhar);
        else sedaRodando = false;
      };
      function iniciarSeda() { if (!sedaRodando) { sedaRodando = true; requestAnimationFrame(desenhar); } }
      iniciarSeda();
      iniciarSedaGlobal = iniciarSeda;
      tela.classList.add("ativa");
    }
  }

  /* mapa desenhado: abre a partir da escola quando aparece na tela */
  const mapa = document.getElementById("mapa");
  if (mapa) {
    if (reduzir || !("IntersectionObserver" in window)) mapa.classList.add("aberto");
    else {
      const obsMapa = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { mapa.classList.add("aberto"); obsMapa.disconnect(); }
      }), { threshold: .35 });
      obsMapa.observe(mapa);
    }
  }

  /* mural de opiniões aberto direto do arquivo (file://): módulos não carregam assim */
  if (location.protocol === "file:" && document.getElementById("opCaixa")) {
    const v = document.getElementById("varalVazio");
    if (v) v.textContent = "O mural de opiniões só funciona com o site publicado ou aberto pelo Live Server.";
  }
}
