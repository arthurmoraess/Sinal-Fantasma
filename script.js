/* ==========================================================================
   SINAL FANTASMA — LÓGICA PRINCIPAL DO JOGO (RSA MANUAL + VÍDEOS + BLECAUTE)
   ========================================================================== */

(() => {
  const VIDEOS_INTRO = {
    1: "assets/video-intro-1.mp4",
    2: "assets/video-intro-cidade.mp4",
    3: "assets/video-intro-2.mp4",
  };

  const VIDEO_APAGAO = "assets/video-apagao.mp4";
  const VIDEO_VITORIA = "assets/video-vitoria.mp4";

  const LEGENDAS_INTRO = [
    { tempo: 0, texto: "Novembro de 1944, 3 da madrugada no Bunker 44." },
    { tempo: 4.5, texto: "Enquanto o mundo dorme, a guerra acontece em silêncio, escondida nas ondas deste rádio." },
    { tempo: 11.5, texto: "Londres e Normandia dependem das suas chaves matemáticas para falar sem serem ouvidas." },
    { tempo: 17.5, texto: "Mas há um sinal fantasma cruzando a nossa frequência, uma transmissão inimiga disfarçada de mensagem aliada." },
    { tempo: 25, texto: "As regras do Comando são claras: se você bloquear os nossos por engano, será expulso da Inteligência; mas se deixar o inimigo passar, a operação inteira cai." },
    { tempo: 33, texto: "O receptor está aceso, operador. Assuma o seu posto e decifre o código." },
  ];

  const LEGENDAS_APAGAO = [
    { tempo: 0, texto: "04h42 da madrugada. Uma explosão atinge a subestação elétrica externa do setor." },
    { tempo: 4.2, texto: "Um pico de energia sobrecarrega os fusíveis do Bunker 44 — as luzes principais apagam e o circuito da Calculadora Modular entra em curto!" },
    { tempo: 10.2, texto: "Apenas a luz vermelha de emergência e o rádio a bateria sobreviveram. Agora você está por conta própria, operador: lápis, papel e aritmética modular na mão!" },
  ];

  const LEGENDAS_VITORIA = [
    { tempo: 0, texto: "Todas as transmissões foram autenticadas e nenhuma chave foi quebrada." },
    { tempo: 5, texto: "Os sinais fantasmas do inimigo foram interceptados e bloqueados antes que pudessem enganar nossas linhas." },
    { tempo: 12.5, texto: "Graças à sua precisão matemática, as ordens criptografadas chegaram intactas a Londres e à Normandia." },
    { tempo: 19.5, texto: "O amanhecer chegou ao Bunker 44, e a operação está salva. Excelente trabalho, operador." },
  ];

  const LEGENDAS_DERROTA = [
    { tempo: 0, texto: "O silêncio voltou ao Bunker 44, mas pelo motivo errado." },
    { tempo: 4.5, texto: "Uma única chave mal aplicada abriu a brecha que o inimigo esperava." },
    { tempo: 9.5, texto: "As transmissões entre Londres e a Normandia foram comprometidas, e a operação aliada caiu na emboscada antes mesmo do amanhecer." },
    { tempo: 18.5, texto: "O Alto Comando acaba de revogar as suas credenciais da Inteligência. Na guerra das sombras não existe segunda chance." },
  ];

  const RODADAS = [
    {
      numero: 1,
      freq: "4.82 MHz",
      semCalculadora: false,
      titulo: "RODADA 1 — DESPACHO DE RECONHECIMENTO",
      contexto:
        "O Posto Alfa (Londres) pede confirmação de código curto sobre a rota marítima antes do amanhecer.",
      envio: {
        destinatarioId: "ALFA",
        destinatarioNome: "Posto Alfa (Londres)",
        mensagem: "MAR",
        significado: "Rota marítima liberada para reconhecimento (1 palavra, 3 letras).",
      },
      recepcao: {
        tipoReal: "ALIADA",
        remetenteId: "ALFA",
        remetenteNome: "Posto Alfa (Londres)",
        textoOriginal: "LUZ",
        explicacao:
          "A chave pública do Posto Alfa (e=3, n=33) decifrou 07 22 03 em 13 22 27 → LUZ, confirmando autenticidade aliada.",
      },
    },
    {
      numero: 2,
      freq: "6.15 MHz",
      semCalculadora: false,
      titulo: "RODADA 2 — MANOBRA NA NORMANDIA (5 LETRAS)",
      contexto:
        "O volume de tráfego aumentou. Envie uma palavra completa de 5 letras ao Posto Bravo (Normandia) e audite o sinal de 5 blocos recebido.",
      envio: {
        destinatarioId: "BRAVO",
        destinatarioNome: "Posto Bravo (Normandia)",
        mensagem: "NORTE",
        significado: "Deslocar patrulha pelo flanco norte (palavra de 5 letras).",
      },
      recepcao: {
        tipoReal: "INIMIGA",
        remetenteId: "INIMIGO",
        remetenteNome: "Estação Inimiga Não Identificada",
        textoOriginal: "FALSO",
        explicacao:
          "Nem Alfa (e=3, n=33) nem Bravo (e=5, n=51) transformam 28 18 07 15 36 em texto válido em A–Z. Transmissão inimiga confirmada.",
      },
    },
    {
      numero: 3,
      freq: "5.40 MHz",
      semCalculadora: false,
      titulo: "RODADA 3 — ORDEM COMPOSTA E CONFIRMAÇÃO (5 LETRAS)",
      contexto:
        "Envie uma ordem de duas palavras (7 letras) ao Posto Bravo e decifre o retorno de 5 blocos vindo da frente.",
      envio: {
        destinatarioId: "BRAVO",
        destinatarioNome: "Posto Bravo (Normandia)",
        mensagem: "ROTA SUL",
        significado: "Liberar travessia pela rota sul (2 palavras = 7 letras no total).",
      },
      recepcao: {
        tipoReal: "ALIADA",
        remetenteId: "BRAVO",
        remetenteNome: "Posto Bravo (Normandia)",
        textoOriginal: "SALVO",
        explicacao:
          "A chave pública do Posto Bravo (e=5, n=51) decifrou 29 32 13 44 16 em 20 02 13 23 16 → SALVO, confirmando que o comboio chegou em segurança.",
      },
    },
    {
      numero: 4,
      freq: "7.09 MHz",
      semCalculadora: true,
      titulo: "RODADA 4 — OPERAÇÃO NO ESCURO (5 LETRAS SEM CALCULADORA)",
      contexto:
        "PICO DE ENERGIA! A Calculadora Modular queimou. Resolva na mão uma palavra de 5 letras no envio e outra de 5 letras na recepção antes do amanhecer.",
      envio: {
        destinatarioId: "ALFA",
        destinatarioNome: "Posto Alfa (Londres)",
        mensagem: "FINAL",
        significado: "Encerramento do protocolo noturno (5 letras — resolva na mão com e=3, n=33).",
      },
      recepcao: {
        tipoReal: "INIMIGA",
        remetenteId: "INIMIGO",
        remetenteNome: "Sabotador Inimigo (Chave Clandestina)",
        textoOriginal: "FARSA",
        explicacao:
          "Os 5 blocos 28 18 24 15 18 não geram palavra legível com Alfa (07 24 [30?] 09 24) nem com Bravo (10 18 [45?] 36 18), estourando o limite 02..27 da tabela. Você bloqueou a armadilha final sem calculadora!",
      },
    },
  ];

  const NOMES_CHAVES = {
    ALFA: "Posto Alfa (e = 3, n = 33)",
    BRAVO: "Posto Bravo (e = 5, n = 51)",
  };

  const estado = {
    rodadaIdx: 0,
    etapa: "ENVIO",
    blocosRecebidosAtual: [],
    historicoMensagens: [],
    mensagemSelecionadaIdx: 0,
    acaoModalResultado: null,
    acaoConfirmacaoResposta: null,
    partidaAtiva: false,
    cenaIntroAtual: 0,
    timerFallbackIntro: null,
    timerFallbackApagao: null,
    timerFallbackFinal: null,
    treino1Ok: false,
    treino2Ok: false,
  };

  const el = {
    cinematicaIntro: document.getElementById("cinematica-intro"),
    introInicio: document.getElementById("intro-inicio"),
    btnIniciarIntro: document.getElementById("btn-iniciar-intro"),
    btnPularDireto: document.getElementById("btn-pular-direto"),
    palcoIntro: document.getElementById("palco-intro"),
    videoCenaIntro: document.getElementById("video-cena-intro"),
    imgCenaBunkerFallback: document.getElementById("img-cena-bunker-fallback"),
    textoLegendaIntro: document.getElementById("texto-legenda-intro"),
    btnPularIntro: document.getElementById("btn-pular-intro"),
    audioIntro: document.getElementById("audio-intro"),
    btnReverCinematica: document.getElementById("btn-rever-cinematica"),

    cinematicaApagao: document.getElementById("cinematica-apagao"),
    flashPicoEnergia: document.getElementById("flash-pico-energia"),
    videoCenaApagao: document.getElementById("video-cena-apagao"),
    imgBunkerApagaoFallback: document.getElementById("img-bunker-apagao-fallback"),
    textoLegendaApagao: document.getElementById("texto-legenda-apagao"),
    btnPularApagao: document.getElementById("btn-pular-apagao"),
    audioApagao: document.getElementById("audio-apagao"),

    telaIntro: document.getElementById("tela-intro"),
    telaTutorial: document.getElementById("tela-tutorial"),
    telaJogo: document.getElementById("tela-jogo"),
    telaFinal: document.getElementById("tela-final"),

    btnIntroContinuar: document.getElementById("btn-intro-continuar"),
    btnTutVoltarInicio: document.getElementById("btn-tut-voltar-inicio"),
    btnTutVoltarInicioRodape: document.getElementById("btn-tut-voltar-inicio-rodape"),
    btnTutorialContinuar: document.getElementById("btn-tutorial-continuar"),

    tutGradeAlfabeto: document.getElementById("tut-grade-alfabeto"),
    tutCalcBase: document.getElementById("tut-calc-base"),
    tutCalcExp: document.getElementById("tut-calc-exp"),
    tutCalcMod: document.getElementById("tut-calc-mod"),
    btnTutCalcMod: document.getElementById("btn-tut-calc-mod"),
    tutCalcRes: document.getElementById("tut-calc-res"),

    tutM0: document.getElementById("tut-m-0"),
    tutM1: document.getElementById("tut-m-1"),
    tutM2: document.getElementById("tut-m-2"),
    tutC0: document.getElementById("tut-c-0"),
    tutC1: document.getElementById("tut-c-1"),
    tutC2: document.getElementById("tut-c-2"),
    btnTutValidarEnvio: document.getElementById("btn-tut-validar-envio"),
    tutFeedbackEnvio: document.getElementById("tut-feedback-envio"),

    tutD0: document.getElementById("tut-d-0"),
    tutD1: document.getElementById("tut-d-1"),
    tutD2: document.getElementById("tut-d-2"),
    tutInputDecripto: document.getElementById("tut-input-decripto"),
    tutSelectOrigem: document.getElementById("tut-select-origem"),
    btnTutValidarDecripto: document.getElementById("btn-tut-validar-decripto"),
    tutFeedbackDecripto: document.getElementById("tut-feedback-decripto"),

    badgeRodada: document.getElementById("badge-rodada"),
    ledSinal: document.getElementById("led-sinal"),
    textoStatusRadio: document.getElementById("texto-status-radio"),
    overlayAvisoRadio: document.getElementById("overlay-aviso-radio"),
    hudLocalTexto: document.getElementById("hud-local-texto"),
    btnReverTutorial: document.getElementById("btn-rever-tutorial"),
    btnTopoVoltarInicio: document.getElementById("btn-topo-voltar-inicio"),
    btnMesaVoltarInicio: document.getElementById("btn-mesa-voltar-inicio"),
    btnMsgVoltarInicio: document.getElementById("btn-msg-voltar-inicio"),

    painelCalc: document.getElementById("painel-calc"),
    avisoCalcQueimada: document.getElementById("aviso-calc-queimada"),
    calcBase: document.getElementById("calc-base"),
    calcExp: document.getElementById("calc-exp"),
    calcMod: document.getElementById("calc-mod"),
    btnCalcularMod: document.getElementById("btn-calcular-mod"),
    calcResNum: document.getElementById("calc-res-num"),
    calcResLetra: document.getElementById("calc-res-letra"),
    gradeAlfabeto: document.getElementById("grade-alfabeto"),
    logRsa: document.getElementById("log-rsa"),

    tabMesa: document.getElementById("tab-mesa"),
    tabMensagem: document.getElementById("tab-mensagem"),
    badgeNovaMsg: document.getElementById("badge-nova-msg"),
    viewMesa: document.getElementById("view-mesa"),
    viewMensagem: document.getElementById("view-mensagem"),

    badgeEtapa: document.getElementById("badge-etapa"),
    tituloRodada: document.getElementById("titulo-rodada"),
    contextoRodada: document.getElementById("contexto-rodada"),

    blocoEnvio: document.getElementById("bloco-envio"),
    btnAbrirAbaMsgEnvio: document.getElementById("btn-abrir-aba-msg-envio"),
    envioDestinatario: document.getElementById("envio-destinatario"),
    envioTextoClaro: document.getElementById("envio-texto-claro"),
    envioSignificado: document.getElementById("envio-significado"),
    selectChaveEnvio: document.getElementById("select-chave-envio"),
    inputEnvioCifrado: document.getElementById("input-envio-cifrado"),
    dicaFormatoEnvio: document.getElementById("dica-formato-envio"),
    envioFeedback: document.getElementById("envio-feedback"),
    btnEnviarRadio: document.getElementById("btn-enviar-radio"),

    blocoRecepcao: document.getElementById("bloco-recepcao"),
    btnAbrirAbaMsgRecepcao: document.getElementById("btn-abrir-aba-msg-recepcao"),
    recepcaoBlocos: document.getElementById("recepcao-blocos"),
    inputRecepcaoTexto: document.getElementById("input-recepcao-texto"),
    labelOrigemAliada: document.getElementById("label-origem-aliada"),
    labelOrigemInimiga: document.getElementById("label-origem-inimiga"),
    recepcaoFeedback: document.getElementById("recepcao-feedback"),
    btnConfirmarAnalise: document.getElementById("btn-confirmar-analise"),

    btnVoltarMesa: document.getElementById("btn-voltar-mesa"),
    abaMsgCarimbo: document.getElementById("aba-msg-carimbo"),
    abaMsgTitulo: document.getElementById("aba-msg-titulo"),
    abaMsgMeta: document.getElementById("aba-msg-meta"),
    abaMsgConteudo: document.getElementById("aba-msg-conteudo"),
    abaMsgNota: document.getElementById("aba-msg-nota"),
    listaHistoricoMsg: document.getElementById("lista-historico-msg"),

    finalFaixa: document.getElementById("final-faixa"),
    finalCarimboTopo: document.getElementById("final-carimbo-topo"),
    finalTitulo: document.getElementById("final-titulo"),
    finalSubtitulo: document.getElementById("final-subtitulo"),
    finalPalco: document.getElementById("final-palco"),
    finalVideo: document.getElementById("final-video"),
    finalImg: document.getElementById("final-img"),
    finalHudStatus: document.getElementById("final-hud-status"),
    finalLegendaBox: document.getElementById("final-legenda-box"),
    finalLegendaTexto: document.getElementById("final-legenda-texto"),
    btnFinalOuvirNovamente: document.getElementById("btn-final-ouvir-novamente"),
    audioFinal: document.getElementById("audio-final"),
    finalEpilogo: document.getElementById("final-epilogo"),
    finalAutopsia: document.getElementById("final-autopsia"),
    btnFinalInicio: document.getElementById("btn-final-inicio"),
    btnFinalJogarNovamente: document.getElementById("btn-final-jogar-novamente"),

    modalConfirmarResposta: document.getElementById("modal-confirmar-resposta"),
    confirmRespTitulo: document.getElementById("confirm-resp-titulo"),
    confirmRespTexto: document.getElementById("confirm-resp-texto"),
    confirmRespResumo: document.getElementById("confirm-resp-resumo"),
    btnConfirmRespRevisar: document.getElementById("btn-confirm-resp-revisar"),
    btnConfirmRespSim: document.getElementById("btn-confirm-resp-sim"),

    popupMsgOverlay: document.getElementById("popup-msg-overlay"),
    popupMsgCarimbo: document.getElementById("popup-msg-carimbo"),
    popupMsgTitulo: document.getElementById("popup-msg-titulo"),
    popupMsgMeta: document.getElementById("popup-msg-meta"),
    popupMsgCorpo: document.getElementById("popup-msg-corpo"),
    popupMsgBtnOk: document.getElementById("popup-msg-btn-ok"),

    modalConfirmarInicio: document.getElementById("modal-confirmar-inicio"),
    btnCancelarInicio: document.getElementById("btn-cancelar-inicio"),
    btnConfirmarVoltaInicio: document.getElementById("btn-confirmar-volta-inicio"),

    modalResultado: document.getElementById("modal-resultado"),
    resCarimbo: document.getElementById("res-carimbo"),
    resTitulo: document.getElementById("res-titulo"),
    resMensagem: document.getElementById("res-mensagem"),
    resDetalhe: document.getElementById("res-detalhe"),
    resBtnAcao: document.getElementById("res-btn-acao"),
    resBtnInicio: document.getElementById("res-btn-inicio"),

    modalRegras: document.getElementById("modal-regras"),
    btnFecharRegras: document.getElementById("btn-fechar-regras"),
    btnRegrasVoltarInicio: document.getElementById("btn-regras-voltar-inicio"),
  };

  function algumModalAberto() {
    return [
      el.modalConfirmarResposta,
      el.popupMsgOverlay,
      el.modalConfirmarInicio,
      el.modalResultado,
      el.modalRegras,
      el.cinematicaIntro,
      el.cinematicaApagao,
    ].some((m) => m && !m.classList.contains("oculto"));
  }

  function desfocarAtivo() {
    if (document.activeElement && typeof document.activeElement.blur === "function") {
      document.activeElement.blur();
    }
  }

  function reproduzirAudioComFallback(audioEl, aoFalharOuSemArquivo) {
    if (!audioEl) {
      aoFalharOuSemArquivo();
      return;
    }

    if (audioEl.error) {
      aoFalharOuSemArquivo();
      return;
    }

    audioEl.onerror = aoFalharOuSemArquivo;
    try {
      const prom = audioEl.play();
      if (prom && typeof prom.catch === "function") {
        prom.catch(() => {
          aoFalharOuSemArquivo();
        });
      }
    } catch (_) {
      aoFalharOuSemArquivo();
    }
  }

  /* ========================================================================
     CINEMÁTICA DE ABERTURA
     ======================================================================== */
  function limparTimerIntro() {
    if (estado.timerFallbackIntro !== null) {
      clearInterval(estado.timerFallbackIntro);
      estado.timerFallbackIntro = null;
    }
  }

  function garantirElementoVideoIntro() {
    if (!el.palcoIntro) return null;
    let vid = document.getElementById("video-cena-intro");
    if (!vid) {
      vid = document.createElement("video");
      vid.id = "video-cena-intro";
      vid.className = "img-cinematica-fundo oculto";
      vid.muted = true;
      vid.playsInline = true;
      vid.loop = true;
      el.palcoIntro.prepend(vid);
    }
    el.videoCenaIntro = vid;
    return vid;
  }

  function mostrarFallbackImagemIntro(caminhoImg) {
    if (el.videoCenaIntro) {
      el.videoCenaIntro.pause();
      el.videoCenaIntro.classList.add("oculto");
    }
    if (el.imgCenaBunkerFallback) {
      el.imgCenaBunkerFallback.src = caminhoImg;
      el.imgCenaBunkerFallback.classList.remove("oculto");
    }
  }

  function trocarVideoIntro(numeroCena) {
    if (estado.cenaIntroAtual === numeroCena) return;
    estado.cenaIntroAtual = numeroCena;

    const vid = garantirElementoVideoIntro();
    const arquivoVideo = VIDEOS_INTRO[numeroCena];
    const fallbackPorCena = {
      1: "assets/cenario-bunker.png",
      2: "assets/cenario-bunker.png",
      3: "assets/operador-retrato.jpg",
    };

    if (!vid || !arquivoVideo) {
      mostrarFallbackImagemIntro(fallbackPorCena[numeroCena] || "assets/cenario-bunker.png");
      return;
    }

    if (el.imgCenaBunkerFallback) {
      el.imgCenaBunkerFallback.classList.add("oculto");
    }

    vid.classList.remove("oculto");
    vid.classList.add("video-transicao");
    vid.muted = true;
    vid.playsInline = true;
    vid.loop = true;

    vid.onerror = () => {
      mostrarFallbackImagemIntro(fallbackPorCena[numeroCena] || "assets/cenario-bunker.png");
    };

    vid.onloadeddata = () => {
      vid.classList.remove("video-transicao");
    };

    vid.src = arquivoVideo;
    vid.currentTime = 0;
    vid.load();
    vid.play().catch(() => {
      vid.classList.remove("video-transicao");
    });
  }

  function atualizarQuadroIntro(segundos) {
    if (segundos >= 25) {
      trocarVideoIntro(3);
    } else if (segundos >= 11.5) {
      trocarVideoIntro(2);
    } else {
      trocarVideoIntro(1);
    }

    const atual = [...LEGENDAS_INTRO].reverse().find((item) => segundos >= item.tempo);
    if (atual && el.textoLegendaIntro.textContent !== atual.texto) {
      el.textoLegendaIntro.textContent = atual.texto;
    }
  }

  function iniciarCinematicaIntro() {
    if (!el.cinematicaIntro) return;
    limparTimerIntro();
    desfocarAtivo();

    el.cinematicaIntro.classList.remove("oculto");
    el.introInicio.classList.add("oculto");
    el.palcoIntro.classList.remove("oculto");
    el.textoLegendaIntro.textContent = LEGENDAS_INTRO[0].texto;

    estado.cenaIntroAtual = 0;
    trocarVideoIntro(1);

    AudioBunker.definirModoNarracao(true);
    el.audioIntro.currentTime = 0;

    const iniciarModoTemporizado = () => {
      let decorrido = 0;
      limparTimerIntro();
      estado.timerFallbackIntro = window.setInterval(() => {
        decorrido += 0.5;
        atualizarQuadroIntro(decorrido);
        if (decorrido >= 38) {
          encerrarCinematicaIntro();
        }
      }, 500);
    };

    reproduzirAudioComFallback(el.audioIntro, iniciarModoTemporizado);
  }

  function encerrarCinematicaIntro() {
    limparTimerIntro();
    if (el.videoCenaIntro) {
      el.videoCenaIntro.pause();
    }
    if (el.audioIntro) {
      el.audioIntro.pause();
      el.audioIntro.currentTime = 0;
    }
    if (el.cinematicaIntro) {
      el.cinematicaIntro.classList.add("oculto");
    }
    AudioBunker.definirModoNarracao(false);
  }

  /* ========================================================================
     CINEMÁTICA DE BLECAUTE (TRANSIÇÃO DA RODADA 3 PARA A RODADA 4)
     ======================================================================== */
  function limparTimerApagao() {
    if (estado.timerFallbackApagao !== null) {
      clearInterval(estado.timerFallbackApagao);
      estado.timerFallbackApagao = null;
    }
  }

  function iniciarVideoApagao() {
    if (!el.videoCenaApagao) {
      if (el.imgBunkerApagaoFallback) el.imgBunkerApagaoFallback.classList.remove("oculto");
      return;
    }

    if (el.imgBunkerApagaoFallback) {
      el.imgBunkerApagaoFallback.classList.add("oculto");
    }

    el.videoCenaApagao.classList.remove("oculto");
    el.videoCenaApagao.muted = true;
    el.videoCenaApagao.playsInline = true;
    el.videoCenaApagao.loop = true;

    el.videoCenaApagao.onerror = () => {
      el.videoCenaApagao.pause();
      el.videoCenaApagao.classList.add("oculto");
      if (el.imgBunkerApagaoFallback) {
        el.imgBunkerApagaoFallback.classList.remove("oculto");
      }
    };

    if (!el.videoCenaApagao.getAttribute("src")) {
      el.videoCenaApagao.src = VIDEO_APAGAO;
    }
    el.videoCenaApagao.currentTime = 0;
    el.videoCenaApagao.play().catch(() => {});
  }

  function iniciarCinematicaApagao() {
    if (!el.cinematicaApagao) {
      carregarRodada(3);
      return;
    }
    limparTimerApagao();
    desfocarAtivo();

    el.cinematicaApagao.classList.remove("oculto");
    el.textoLegendaApagao.textContent = LEGENDAS_APAGAO[0].texto;

    if (el.flashPicoEnergia) {
      el.flashPicoEnergia.classList.remove("ativo");
      void el.flashPicoEnergia.offsetWidth;
      el.flashPicoEnergia.classList.add("ativo");
    }

    iniciarVideoApagao();
    AudioBunker.definirModoNarracao(true);
    AudioBunker.tocarQuedaEnergia();

    const iniciarTimerApagao = () => {
      let decorrido = 0;
      limparTimerApagao();
      estado.timerFallbackApagao = window.setInterval(() => {
        decorrido += 0.5;
        const atual = [...LEGENDAS_APAGAO].reverse().find((item) => decorrido >= item.tempo);
        if (atual && el.textoLegendaApagao.textContent !== atual.texto) {
          el.textoLegendaApagao.textContent = atual.texto;
        }
        if (decorrido >= 16.5) {
          encerrarCinematicaApagao();
        }
      }, 500);
    };

    if (el.audioApagao) {
      el.audioApagao.currentTime = 0;
      el.audioApagao.ontimeupdate = () => {
        const t = el.audioApagao.currentTime;
        const atual = [...LEGENDAS_APAGAO].reverse().find((item) => t >= item.tempo);
        if (atual && el.textoLegendaApagao.textContent !== atual.texto) {
          el.textoLegendaApagao.textContent = atual.texto;
        }
      };
      el.audioApagao.onended = encerrarCinematicaApagao;
      reproduzirAudioComFallback(el.audioApagao, iniciarTimerApagao);
    } else {
      iniciarTimerApagao();
    }
  }

  function encerrarCinematicaApagao() {
    limparTimerApagao();
    if (el.videoCenaApagao) {
      el.videoCenaApagao.pause();
    }
    if (el.audioApagao) {
      el.audioApagao.pause();
      el.audioApagao.currentTime = 0;
    }
    if (el.cinematicaApagao) {
      el.cinematicaApagao.classList.add("oculto");
    }
    AudioBunker.definirModoNarracao(false);
    carregarRodada(3);
  }

  /* ========================================================================
     NARRAÇÃO E VÍDEO DOS FINAIS
     ======================================================================== */
  function limparTimerFinal() {
    if (estado.timerFallbackFinal !== null) {
      clearInterval(estado.timerFallbackFinal);
      estado.timerFallbackFinal = null;
    }
  }

  function pararNarracaoFinal() {
    limparTimerFinal();
    if (el.finalVideo) {
      el.finalVideo.pause();
    }
    if (el.audioFinal) {
      el.audioFinal.pause();
      el.audioFinal.currentTime = 0;
    }
    AudioBunker.definirModoNarracao(false);
  }

  function tocarNarracaoFinal(ehBom) {
    if (!el.audioFinal) return;
    limparTimerFinal();

    const roteiro = ehBom ? LEGENDAS_VITORIA : LEGENDAS_DERROTA;
    const arquivoAudio = ehBom ? "assets/narracao-vitoria.mp3" : "assets/narracao-gameover.mp3";
    const duracaoTotal = ehBom ? 25.5 : 26.5;

    el.finalLegendaTexto.textContent = roteiro[0].texto;
    el.audioFinal.pause();
    el.audioFinal.src = arquivoAudio;
    el.audioFinal.load();
    el.audioFinal.currentTime = 0;

    AudioBunker.definirModoNarracao(true);

    const iniciarTimerLegendas = () => {
      let decorrido = 0;
      limparTimerFinal();
      estado.timerFallbackFinal = window.setInterval(() => {
        decorrido += 0.5;
        const atual = [...roteiro].reverse().find((item) => decorrido >= item.tempo);
        if (atual && el.finalLegendaTexto.textContent !== atual.texto) {
          el.finalLegendaTexto.textContent = atual.texto;
        }
        if (decorrido >= duracaoTotal) {
          limparTimerFinal();
          AudioBunker.definirModoNarracao(false);
        }
      }, 500);
    };

    el.audioFinal.ontimeupdate = () => {
      const t = el.audioFinal.currentTime;
      const atual = [...roteiro].reverse().find((item) => t >= item.tempo);
      if (atual && el.finalLegendaTexto.textContent !== atual.texto) {
        el.finalLegendaTexto.textContent = atual.texto;
      }
    };

    el.audioFinal.onended = () => {
      AudioBunker.definirModoNarracao(false);
    };

    reproduzirAudioComFallback(el.audioFinal, iniciarTimerLegendas);
  }

  /* ========================================================================
     NAVEGAÇÃO, BLECAUTE E UTILITÁRIOS
     ======================================================================== */
  function aplicarModoBlecaute(ativo) {
    document.body.classList.toggle("modo-blecaute", Boolean(ativo));
    el.painelCalc.classList.toggle("calc-queimada", Boolean(ativo));
    el.avisoCalcQueimada.classList.toggle("oculto", !ativo);

    el.calcBase.disabled = Boolean(ativo);
    el.calcExp.disabled = Boolean(ativo);
    el.calcMod.disabled = Boolean(ativo);
    el.btnCalcularMod.disabled = Boolean(ativo);

    if (ativo) {
      el.calcBase.value = "";
      el.calcExp.value = "";
      el.calcMod.value = "";
      el.calcResNum.textContent = "ERRO DE TENSÃO • CIRCUITO QUEIMADO";
      el.calcResLetra.textContent = "Sem ajuda eletrônica: calcule M^e mod n manualmente no papel.";
      el.hudLocalTexto.textContent = "GERADOR DE EMERGÊNCIA • CALCULADORA INOPERANTE";
    } else {
      el.calcResNum.textContent = "Aguardando valores...";
      el.calcResLetra.textContent = "Converta o número manualmente na tabela abaixo.";
      el.hudLocalTexto.textContent = "POSTO DE ESCUTA • SETOR ATLÂNTICO";
    }
  }

  function mostrarTela(nome) {
    if (nome !== "final") {
      pararNarracaoFinal();
    }
    if (nome !== "jogo") {
      aplicarModoBlecaute(false);
    }
    el.telaIntro.classList.toggle("oculto", nome !== "intro");
    el.telaTutorial.classList.toggle("oculto", nome !== "tutorial");
    el.telaJogo.classList.toggle("oculto", nome !== "jogo");
    el.telaFinal.classList.toggle("oculto", nome !== "final");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function voltarParaInicioDireto() {
    estado.partidaAtiva = false;
    estado.acaoConfirmacaoResposta = null;
    estado.acaoModalResultado = null;
    limparTimerApagao();
    pararNarracaoFinal();
    aplicarModoBlecaute(false);
    if (el.videoCenaApagao) el.videoCenaApagao.pause();
    el.cinematicaApagao.classList.add("oculto");
    el.modalConfirmarResposta.classList.add("oculto");
    el.modalConfirmarInicio.classList.add("oculto");
    el.modalResultado.classList.add("oculto");
    el.modalRegras.classList.add("oculto");
    el.popupMsgOverlay.classList.add("oculto");
    mostrarTela("intro");
  }

  function solicitarVoltaAoInicio() {
    if (estado.partidaAtiva) {
      desfocarAtivo();
      el.modalConfirmarInicio.classList.remove("oculto");
    } else {
      voltarParaInicioDireto();
    }
  }

  function abrirConfirmacaoResposta({ titulo, texto, resumoHtml, aoConfirmar }) {
    desfocarAtivo();
    el.confirmRespTitulo.textContent = titulo;
    el.confirmRespTexto.textContent = texto;
    el.confirmRespResumo.innerHTML = resumoHtml;
    estado.acaoConfirmacaoResposta = aoConfirmar;
    el.modalConfirmarResposta.classList.remove("oculto");
  }

  function adicionarLog(texto, tipo = "") {
    const li = document.createElement("li");
    if (tipo === "ok") li.classList.add("log-ok");
    if (tipo === "erro") li.classList.add("log-erro");
    li.textContent = texto;
    el.logRsa.prepend(li);
  }

  function definirStatusRadio(texto, corLed) {
    el.textoStatusRadio.textContent = texto;
    el.ledSinal.className = "led";
    if (corLed === "verde") el.ledSinal.classList.add("led-verde");
    if (corLed === "ambar") el.ledSinal.classList.add("led-ambar");
    if (corLed === "vermelho") el.ledSinal.classList.add("led-vermelho");
  }

  function definirDica(elemento, texto, tipo = "") {
    elemento.className = "dica-box";
    if (tipo === "ok") elemento.classList.add("dica-ok");
    if (tipo === "aviso") elemento.classList.add("dica-aviso");
    if (tipo === "erro") elemento.classList.add("dica-erro");
    elemento.textContent = texto;
  }

  function preencherGradeAlfabetica(container) {
    if (!container) return;
    container.innerHTML = "";
    const alfabeto = CryptoRSA.ALFABETO;
    for (let i = 0; i < alfabeto.length; i++) {
      const div = document.createElement("div");
      div.className = "celula-alfa";
      div.innerHTML = `<strong>${alfabeto[i]}</strong>=${String(i + 2).padStart(2, "0")}`;
      container.appendChild(div);
    }
  }

  function montarTabelaAlfabetica() {
    preencherGradeAlfabetica(el.gradeAlfabeto);
    preencherGradeAlfabetica(el.tutGradeAlfabeto);
  }

  function configurarCalculadoraModular() {
    const executar = () => {
      if (RODADAS[estado.rodadaIdx]?.semCalculadora) return;

      const base = parseInt(el.calcBase.value, 10);
      const exp = parseInt(el.calcExp.value, 10);
      const mod = parseInt(el.calcMod.value, 10);

      if (Number.isNaN(base) || Number.isNaN(exp) || Number.isNaN(mod) || mod < 2 || exp < 1 || base < 0) {
        el.calcResNum.textContent = "Preencha Base (≥0), Exp (≥1) e Mod (≥2).";
        el.calcResLetra.textContent = "Consulte e e n no painel de Chaves Aliadas acima.";
        return;
      }

      const res = CryptoRSA.modPow(base, exp, mod);
      const resFmt = String(res).padStart(2, "0");

      el.calcResNum.textContent = `${base}^${exp} mod ${mod} = ${resFmt}`;
      el.calcResLetra.textContent =
        res >= 2 && res <= 27
          ? `Resultado: ${resFmt} (se estiver decifrando, procure ${resFmt} na tabela A–Z)`
          : `Resultado: ${resFmt} (válido ao cifrar; fora do intervalo 02..27 da tabela A–Z)`;
    };

    el.btnCalcularMod.addEventListener("click", executar);
    [el.calcBase, el.calcExp, el.calcMod].forEach((inp) => {
      inp.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          executar();
        }
      });
    });
  }

  /* ========================================================================
     TUTORIAL INTERATIVO PASSO A PASSO
     ======================================================================== */
  function marcarCampoTreino(inputEl, correto) {
    inputEl.classList.remove("input-certo", "input-errado");
    inputEl.classList.add(correto ? "input-certo" : "input-errado");
  }

  function atualizarBotaoLiberarJogo() {
    const pronto = estado.treino1Ok && estado.treino2Ok;
    el.btnTutorialContinuar.disabled = !pronto;
    el.btnTutorialContinuar.textContent = pronto
      ? "ENTRAR NO BUNKER E JOGAR →"
      : "COMPLETE OS 2 TREINOS PARA JOGAR →";
  }

  function configurarTutorial() {
    const rodarCalcTreino = () => {
      const b = parseInt(el.tutCalcBase.value, 10);
      const e = parseInt(el.tutCalcExp.value, 10);
      const n = parseInt(el.tutCalcMod.value, 10);
      if (Number.isNaN(b) || Number.isNaN(e) || Number.isNaN(n) || n < 2 || e < 1 || b < 0) {
        el.tutCalcRes.textContent = "Informe Base, Exp (e) e Mod (n).";
        return;
      }
      const res = CryptoRSA.modPow(b, e, n);
      el.tutCalcRes.textContent = `${b}^${e} mod ${n} = ${String(res).padStart(2, "0")}`;
    };

    el.btnTutCalcMod.addEventListener("click", rodarCalcTreino);
    [el.tutCalcBase, el.tutCalcExp, el.tutCalcMod].forEach((inp) => {
      inp.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          rodarCalcTreino();
        }
      });
    });

    el.btnTutValidarEnvio.addEventListener("click", () => {
      const inputsM = [el.tutM0, el.tutM1, el.tutM2];
      const inputsC = [el.tutC0, el.tutC1, el.tutC2];
      const esperadosM = [20, 16, 13];
      const esperadosC = [14, 4, 19];

      let todosMOk = true;
      let todosCOk = true;

      inputsM.forEach((inp, idx) => {
        const val = parseInt(inp.value, 10);
        const ok = val === esperadosM[idx];
        marcarCampoTreino(inp, ok);
        if (!ok) todosMOk = false;
      });

      inputsC.forEach((inp, idx) => {
        const val = parseInt(inp.value, 10);
        const ok = val === esperadosC[idx];
        marcarCampoTreino(inp, ok);
        if (!ok) todosCOk = false;
      });

      if (todosMOk && todosCOk) {
        estado.treino1Ok = true;
        definirDica(
          el.tutFeedbackEnvio,
          "Excelente! Você converteu S=20, O=16, L=13 e cifrou cada um com Alfa (3,33) obtendo 14 04 19.",
          "ok"
        );
      } else if (!todosMOk) {
        estado.treino1Ok = false;
        definirDica(
          el.tutFeedbackEnvio,
          "Revise o Passo A: procure S, O e L na Tabela de Referência (A=2 .. Z=27).",
          "erro"
        );
      } else {
        estado.treino1Ok = false;
        definirDica(
          el.tutFeedbackEnvio,
          "Os números M estão certos! Agora revise o Passo B usando M^3 mod 33 na calculadora acima.",
          "erro"
        );
      }
      atualizarBotaoLiberarJogo();
    });

    el.btnTutValidarDecripto.addEventListener("click", () => {
      const inputsD = [el.tutD0, el.tutD1, el.tutD2];
      const esperadosD = [15, 2, 22];

      let todosDOk = true;
      inputsD.forEach((inp, idx) => {
        const val = parseInt(inp.value, 10);
        const ok = val === esperadosD[idx];
        marcarCampoTreino(inp, ok);
        if (!ok) todosDOk = false;
      });

      const palavra = CryptoRSA.normalizarTexto(el.tutInputDecripto.value);
      const origem = el.tutSelectOrigem.value;

      const palavraOk = palavra === "NAU";
      const origemOk = origem === "ALIADA";
      marcarCampoTreino(el.tutInputDecripto, palavraOk);
      marcarCampoTreino(el.tutSelectOrigem, origemOk);

      if (todosDOk && palavraOk && origemOk) {
        estado.treino2Ok = true;
        definirDica(
          el.tutFeedbackDecripto,
          "Perfeito! 27→15 (N), 29→02 (A), 22→22 (U) formam NAU, confirmando mensagem ALIADA.",
          "ok"
        );
      } else if (!todosDOk) {
        estado.treino2Ok = false;
        definirDica(
          el.tutFeedbackDecripto,
          "Revise o Passo A: calcule C^3 mod 33 para 27, 29 e 22 usando a calculadora de treino.",
          "erro"
        );
      } else {
        estado.treino2Ok = false;
        definirDica(
          el.tutFeedbackDecripto,
          "Os cálculos C^3 mod 33 estão certos! Converta os 3 números na tabela e marque a origem.",
          "erro"
        );
      }
      atualizarBotaoLiberarJogo();
    });
  }

  /* ========================================================================
     ABAS E ARQUIVO DE MENSAGENS
     ======================================================================== */
  function abrirAba(aba) {
    const ehMesa = aba === "mesa";
    el.tabMesa.classList.toggle("aba-ativa", ehMesa);
    el.tabMensagem.classList.toggle("aba-ativa", !ehMesa);
    el.viewMesa.classList.toggle("oculto", !ehMesa);
    el.viewMensagem.classList.toggle("oculto", ehMesa);
    if (!ehMesa) {
      el.badgeNovaMsg.classList.add("oculto");
      renderizarAbaMensagem();
    }
  }

  function registrarMensagemNoArquivo(item, mostrarPopup) {
    estado.historicoMensagens.push(item);
    estado.mensagemSelecionadaIdx = estado.historicoMensagens.length - 1;
    el.badgeNovaMsg.classList.remove("oculto");
    renderizarAbaMensagem();

    if (mostrarPopup) {
      desfocarAtivo();
      el.popupMsgCarimbo.textContent = item.carimbo;
      el.popupMsgCarimbo.className = `carimbo-folha ${item.carimboClasse}`;
      el.popupMsgTitulo.textContent = item.titulo;
      el.popupMsgMeta.textContent = item.meta;
      el.popupMsgCorpo.textContent = item.conteudo;
      el.popupMsgOverlay.classList.remove("oculto");
    }
  }

  function renderizarAbaMensagem() {
    if (estado.historicoMensagens.length === 0) return;
    const item = estado.historicoMensagens[estado.mensagemSelecionadaIdx];
    el.abaMsgCarimbo.textContent = item.carimbo;
    el.abaMsgCarimbo.className = `carimbo-folha ${item.carimboClasse}`;
    el.abaMsgTitulo.textContent = item.titulo;
    el.abaMsgMeta.textContent = item.meta;
    el.abaMsgConteudo.textContent = item.conteudo;
    el.abaMsgNota.textContent = item.nota;

    el.listaHistoricoMsg.innerHTML = "";
    estado.historicoMensagens.forEach((msg, idx) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hist-item" + (idx === estado.mensagemSelecionadaIdx ? " hist-atual" : "");
      btn.innerHTML = `<span>${msg.resumoLista}</span><span>${msg.etiqueta}</span>`;
      btn.addEventListener("click", () => {
        estado.mensagemSelecionadaIdx = idx;
        renderizarAbaMensagem();
      });
      li.appendChild(btn);
      el.listaHistoricoMsg.appendChild(li);
    });
  }

  /* ========================================================================
     FLUXO DAS 4 RODADAS
     ======================================================================== */
  function iniciarNovaPartida() {
    pararNarracaoFinal();
    limparTimerApagao();
    estado.rodadaIdx = 0;
    estado.etapa = "ENVIO";
    estado.historicoMensagens = [];
    estado.mensagemSelecionadaIdx = 0;
    estado.acaoConfirmacaoResposta = null;
    estado.acaoModalResultado = null;
    estado.partidaAtiva = true;
    el.logRsa.innerHTML = "";
    aplicarModoBlecaute(false);
    adicionarLog("Turno iniciado no Bunker 44. Modo RSA manual ativado.");
    mostrarTela("jogo");
    carregarRodada(0);
  }

  function carregarRodada(idx) {
    estado.rodadaIdx = idx;
    estado.etapa = "ENVIO";
    const r = RODADAS[idx];

    aplicarModoBlecaute(Boolean(r.semCalculadora));

    const qtdLetras = CryptoRSA.normalizarTexto(r.envio.mensagem).length;
    const temEspaco = r.envio.mensagem.includes(" ");

    el.badgeRodada.textContent = `RODADA ${r.numero} / ${RODADAS.length}`;
    el.overlayAvisoRadio.textContent = r.semCalculadora
      ? `TURNO ${r.numero} • BLECAUTE (SEM CALCULADORA) • ${r.freq}`
      : `TURNO ${r.numero} • FREQ. ${r.freq}`;
    el.badgeEtapa.textContent = r.semCalculadora
      ? "ETAPA 1 DE 2 • CÁLCULO MANUAL NO ESCURO"
      : "ETAPA 1 DE 2 • CRIPTOGRAFAR MANUALMENTE";
    el.tituloRodada.textContent = r.titulo;
    el.contextoRodada.textContent = r.contexto;

    el.blocoEnvio.classList.remove("oculto");
    el.blocoRecepcao.classList.add("oculto");
    el.envioDestinatario.textContent = r.envio.destinatarioNome;
    el.envioTextoClaro.textContent = r.envio.mensagem;
    el.envioSignificado.textContent = `Nota do Comando: ${r.envio.significado}`;
    el.selectChaveEnvio.value = "";
    el.inputEnvioCifrado.value = "";
    el.inputEnvioCifrado.placeholder = `Digite os ${qtdLetras} blocos separados por espaço`;

    el.dicaFormatoEnvio.innerHTML = temEspaco
      ? `Esta ordem possui <strong>duas palavras</strong> (${qtdLetras} letras no total). Ignore o espaço entre palavras e digite os <strong>${qtdLetras} blocos numéricos</strong> separados por espaço.`
      : `Converta cada letra na tabela (A=2..Z=27), aplique C = M<sup>e</sup> mod n com a chave do destinatário e digite os <strong>${qtdLetras} blocos</strong> separados por espaço.`;

    definirDica(
      el.envioFeedback,
      r.semCalculadora
        ? `Calculadora queimada! Calcule na mão os ${qtdLetras} blocos usando a chave de ${r.envio.destinatarioNome}.`
        : `Selecione a chave pública de ${r.envio.destinatarioNome}, calcule os ${qtdLetras} blocos e transmita pelo rádio.`,
      r.semCalculadora ? "aviso" : ""
    );

    if (r.semCalculadora) {
      adicionarLog("ALERTA: Pico de energia! Calculadora Modular fora de serviço na Rodada 4.", "erro");
    }

    definirStatusRadio(r.semCalculadora ? "ENERGIA DE EMERGÊNCIA" : "AGUARDANDO DESPACHO", r.semCalculadora ? "vermelho" : "ambar");
    abrirAba("mesa");

    registrarMensagemNoArquivo(
      {
        carimbo: `RODADA ${r.numero} • ORDEM DE SAÍDA`,
        carimboClasse: "carimbo-vermelho",
        titulo: `Despacho para ${r.envio.destinatarioNome}`,
        meta: `Turno ${r.numero} • Frequência ${r.freq} • Destino: ${r.envio.destinatarioNome}`,
        conteudo: r.envio.mensagem,
        nota: `Significado: ${r.envio.significado} Criptografe manualmente (${qtdLetras} blocos) usando a chave pública do destinatário.`,
        resumoLista: `Rodada ${r.numero} (Saída) — ${r.envio.destinatarioNome}`,
        etiqueta: r.envio.mensagem,
      },
      true
    );
  }

  function solicitarEnvioDespacho() {
    if (algumModalAberto() || estado.etapa !== "ENVIO") return;

    const r = RODADAS[estado.rodadaIdx];
    const chaveEscolhida = el.selectChaveEnvio.value;
    const textoBruto = el.inputEnvioCifrado.value.trim();
    const qtdEsperada = CryptoRSA.normalizarTexto(r.envio.mensagem).length;

    if (!chaveEscolhida) {
      definirDica(el.envioFeedback, "Selecione primeiro uma Chave Pública (Alfa ou Bravo) antes de transmitir.", "aviso");
      return;
    }

    if (!textoBruto) {
      definirDica(el.envioFeedback, "Digite os blocos numéricos cifrados antes de transmitir pelo rádio.", "aviso");
      return;
    }

    const blocosDigitados = CryptoRSA.parseBlocosDigitados(textoBruto);
    if (!blocosDigitados) {
      definirDica(
        el.envioFeedback,
        "Formato inválido: digite apenas os números dos blocos separados por espaço (ex: 05 08 28).",
        "aviso"
      );
      return;
    }

    if (blocosDigitados.length !== qtdEsperada) {
      definirDica(
        el.envioFeedback,
        `Quantidade incorreta de blocos: "${r.envio.mensagem}" possui ${qtdEsperada} letras, então informe exatamente ${qtdEsperada} blocos separados por espaço.`,
        "aviso"
      );
      return;
    }

    const blocosFormatadosResumo = CryptoRSA.formatarBlocos(blocosDigitados);

    abrirConfirmacaoResposta({
      titulo: "TEM CERTEZA DA SUA RESPOSTA?",
      texto: "O rádio enviará imediatamente este despacho. Se a chave ou os números estiverem errados, a transmissão falhará.",
      resumoHtml: `
        <strong>Destinatário:</strong> ${r.envio.destinatarioNome}<br/>
        <strong>Mensagem original:</strong> ${r.envio.mensagem}<br/>
        <strong>Chave escolhida:</strong> ${NOMES_CHAVES[chaveEscolhida] || chaveEscolhida}<br/>
        <strong>Blocos digitados:</strong> ${blocosFormatadosResumo}
      `,
      aoConfirmar: () => executarEnvioDespacho(chaveEscolhida, blocosFormatadosResumo, blocosDigitados),
    });
  }

  function executarEnvioDespacho(chaveEscolhida, textoBrutoFmt, blocosDigitados) {
    const r = RODADAS[estado.rodadaIdx];
    const blocosEsperados = CryptoRSA.criptografarComPublica(r.envio.mensagem, r.envio.destinatarioId);
    const codigoEsperadoFmt = CryptoRSA.formatarBlocos(blocosEsperados);

    const chaveCorreta = chaveEscolhida === r.envio.destinatarioId;
    const blocosCorretos =
      Array.isArray(blocosDigitados) &&
      blocosDigitados.length === blocosEsperados.length &&
      blocosEsperados.every((v, i) => v === blocosDigitados[i]);

    if (!chaveCorreta || !blocosCorretos) {
      definirStatusRadio("TRANSMISSÃO CORROMPIDA", "vermelho");
      adicionarLog(`Rodada ${r.numero}: despacho enviado com falha criptográfica [${textoBrutoFmt}]!`, "erro");

      const motivoErro = !chaveCorreta
        ? `Você selecionou a chave de <strong>${NOMES_CHAVES[chaveEscolhida]}</strong> em vez da chave pública do destinatário (<strong>${NOMES_CHAVES[r.envio.destinatarioId]}</strong>). O posto aliado aplicou sua Chave Privada e obteve apenas ruído ilegível.`
        : `Você enviou <strong>${textoBrutoFmt}</strong>, mas o cálculo correto de <strong>"${r.envio.mensagem}"</strong> na chave <strong>${NOMES_CHAVES[r.envio.destinatarioId]}</strong> era <strong>${codigoEsperadoFmt}</strong>. Ao decifrar blocos incorretos, o posto aliado recebeu uma ordem corrompida.`;

      exibirTelaFinal({
        tipo: "RUIM",
        faixa: `FINAL RUIM • FALHA NO ENVIO DA RODADA ${r.numero} DE ${RODADAS.length}`,
        carimbo: "TRANSMISSÃO CORROMPIDA • MISSÃO FRACASSADA",
        titulo: "DESPACHO ILEGÍVEL NO RÁDIO",
        subtitulo: "O POSTO ALIADO NÃO CONSEGUIU DECIFRAR SUA ORDEM",
        epilogoHtml: `
          <p>
            <strong>O rádio transmitiu sua mensagem, mas o caos tomou a frequência.</strong> Sem conseguir
            reconstruir a ordem de <strong>"${r.envio.mensagem}"</strong>, o <strong>${r.envio.destinatarioNome}</strong>
            ficou sem coordenadas e teve de recuar sob fogo cruzado.
          </p>
          <p>
            O Comando Aliado rastreou a falha até o console do <strong>Bunker 44</strong> e encerrou seu turno imediatamente.
          </p>
        `,
        autopsiaHtml: `<strong>Diagnóstico Criptográfico (Rodada ${r.numero} — Saída):</strong> ${motivoErro}`,
        textoBotao: "TENTAR NOVAMENTE →",
      });
      return;
    }

    adicionarLog(`Rodada ${r.numero}: "${r.envio.mensagem}" cifrada corretamente (${codigoEsperadoFmt}) e enviada!`, "ok");
    iniciarEtapaRecepcao();
  }

  function iniciarEtapaRecepcao() {
    estado.etapa = "RECEPCAO";
    const r = RODADAS[estado.rodadaIdx];

    estado.blocosRecebidosAtual = CryptoRSA.selarComPrivada(
      r.recepcao.textoOriginal,
      r.recepcao.remetenteId
    );
    const codigoRecebido = CryptoRSA.formatarBlocos(estado.blocosRecebidosAtual);

    el.badgeEtapa.textContent = r.semCalculadora
      ? "ETAPA 2 DE 2 • DECIFRAÇÃO MANUAL SEM CALCULADORA"
      : "ETAPA 2 DE 2 • DESCRIPTOGRAFAR E CLASSIFICAR";
    el.blocoEnvio.classList.add("oculto");
    el.blocoRecepcao.classList.remove("oculto");

    el.recepcaoBlocos.textContent = codigoRecebido;
    el.inputRecepcaoTexto.value = "";
    document.querySelectorAll('input[name="origem-recepcao"]').forEach((rad) => {
      rad.checked = false;
    });
    atualizarVisualOrigem();

    definirDica(
      el.recepcaoFeedback,
      r.semCalculadora
        ? "Sem calculadora! Calcule M = C^e mod n no papel com Alfa (3, 33) e Bravo (5, 51) e veja se gera letras válidas (02..27)."
        : "Calcule M = C^e mod n usando as chaves públicas de Alfa (3, 33) e Bravo (5, 51) e converta o resultado na tabela A–Z.",
      r.semCalculadora ? "aviso" : ""
    );
    definirStatusRadio("SINAL RECEBIDO", "verde");
    adicionarLog(`Rodada ${r.numero}: transmissão recebida [${codigoRecebido}].`);

    registrarMensagemNoArquivo(
      {
        carimbo: `RODADA ${r.numero} • TRANSMISSÃO RECEBIDA`,
        carimboClasse: "carimbo-azul",
        titulo: `Sinal Interceptado na Freq. ${r.freq}`,
        meta: `Turno ${r.numero} • Origem desconhecida — teste Alfa (3, 33) e Bravo (5, 51)`,
        conteudo: codigoRecebido,
        nota: "Aplique M = C^e mod n em cada bloco. Se nenhuma chave gerar palavra legível na tabela A–Z (2..27), marque INIMIGA.",
        resumoLista: `Rodada ${r.numero} (Entrada) — Sinal de Rádio`,
        etiqueta: codigoRecebido,
      },
      true
    );
  }

  function atualizarVisualOrigem() {
    const selecionado = document.querySelector('input[name="origem-recepcao"]:checked');
    const valor = selecionado ? selecionado.value : "";
    el.labelOrigemAliada.classList.toggle("selecionado-aliada", valor === "ALIADA");
    el.labelOrigemInimiga.classList.toggle("selecionado-inimiga", valor === "INIMIGA");
  }

  function exibirTelaFinal({ tipo, faixa, carimbo, titulo, subtitulo, epilogoHtml, autopsiaHtml, textoBotao }) {
    estado.partidaAtiva = false;
    const ehBom = tipo === "BOM";

    el.finalFaixa.textContent = faixa;
    el.finalCarimboTopo.textContent = carimbo;
    el.finalCarimboTopo.className = `carimbo-final ${ehBom ? "carimbo-final-bom" : "carimbo-final-ruim"}`;

    el.finalTitulo.textContent = titulo;
    el.finalTitulo.className = `logo-principal titulo-final-ajustado ${ehBom ? "" : "titulo-final-ruim"}`;
    el.finalSubtitulo.textContent = subtitulo;

    if (ehBom && el.finalVideo) {
      el.finalImg.classList.add("oculto");
      el.finalVideo.classList.remove("oculto");
      el.finalVideo.muted = true;
      el.finalVideo.playsInline = true;
      el.finalVideo.loop = true;

      el.finalVideo.onerror = () => {
        el.finalVideo.pause();
        el.finalVideo.classList.add("oculto");
        el.finalImg.classList.remove("oculto");
        el.finalImg.onerror = () => {
          el.finalImg.onerror = null;
          el.finalImg.src = "assets/cenario-bunker.png";
        };
        el.finalImg.src = "assets/final-vitoria.jpg";
      };

      if (!el.finalVideo.getAttribute("src")) {
        el.finalVideo.src = VIDEO_VITORIA;
      }
      el.finalVideo.currentTime = 0;
      el.finalVideo.play().catch(() => {});
    } else {
      if (el.finalVideo) {
        el.finalVideo.pause();
        el.finalVideo.classList.add("oculto");
      }
      el.finalImg.classList.remove("oculto");
      el.finalImg.onerror = () => {
        el.finalImg.onerror = null;
        el.finalImg.src = "assets/cenario-bunker.png";
      };
      el.finalImg.src = ehBom ? "assets/final-vitoria.jpg" : "assets/final-derrota.jpg";
      el.finalImg.alt = ehBom
        ? "Amanhecer no Bunker 44 com oficiais comemorando a vitória"
        : "Operador derrotado no Bunker 44 sob luzes vermelhas de alerta";
    }

    el.finalHudStatus.textContent = ehBom
      ? "AMANHECER • OPERAÇÃO SALVA"
      : "CREDENCIAIS REVOGADAS • BUNKER 44";

    el.finalLegendaBox.className = `caixa-legenda-final ${ehBom ? "" : "legenda-derrota"}`;

    el.finalEpilogo.className = `caixa-historia ${ehBom ? "" : "caixa-historia-ruim"}`;
    el.finalEpilogo.innerHTML = epilogoHtml;

    el.finalAutopsia.className = `autopsia-box ${ehBom ? "" : "autopsia-ruim"}`;
    el.finalAutopsia.innerHTML = autopsiaHtml;

    el.btnFinalJogarNovamente.textContent = textoBotao;
    el.btnFinalJogarNovamente.className = `btn-pixel btn-grande ${ehBom ? "btn-verde" : "btn-ouro"}`;
    el.btnFinalOuvirNovamente.onclick = () => tocarNarracaoFinal(ehBom);

    mostrarTela("final");
    tocarNarracaoFinal(ehBom);
  }

  function solicitarAnaliseRecepcao() {
    if (algumModalAberto() || estado.etapa !== "RECEPCAO") return;

    const selecionado = document.querySelector('input[name="origem-recepcao"]:checked');

    if (!selecionado) {
      definirDica(el.recepcaoFeedback, "Escolha se a mensagem recebida é ALIADA ou INIMIGA antes de confirmar.", "aviso");
      return;
    }

    const decisao = selecionado.value;
    const valorBruto = el.inputRecepcaoTexto.value.trim();

    if (decisao === "ALIADA") {
      if (!valorBruto) {
        definirDica(
          el.recepcaoFeedback,
          "Você marcou MENSAGEM ALIADA — digite a palavra decifrada em letras (ex: LUZ) antes de confirmar.",
          "aviso"
        );
        return;
      }
      if (/\d/.test(valorBruto)) {
        definirDica(
          el.recepcaoFeedback,
          "Você digitou números! Converta cada número na Tabela Alfabética (A=02..Z=27) e digite apenas a palavra em letras.",
          "aviso"
        );
        return;
      }
    }

    const resumoPalavra =
      decisao === "INIMIGA"
        ? "(não aplicável — classificada como INIMIGA)"
        : valorBruto.toUpperCase();

    abrirConfirmacaoResposta({
      titulo: "TEM CERTEZA DA SUA RESPOSTA?",
      texto: "Revise sua classificação e a palavra decifrada antes de registrar o parecer no Comando.",
      resumoHtml: `
        <strong>Sinal recebido:</strong> ${el.recepcaoBlocos.textContent}<br/>
        <strong>Classificação marcada:</strong> ${decisao === "ALIADA" ? "MENSAGEM ALIADA" : "MENSAGEM INIMIGA"}<br/>
        <strong>Palavra decifrada:</strong> ${resumoPalavra}
      `,
      aoConfirmar: () => executarAnaliseRecepcao(decisao, valorBruto),
    });
  }

  function executarAnaliseRecepcao(decisao, valorBruto) {
    const r = RODADAS[estado.rodadaIdx];
    const textoDigitado = CryptoRSA.normalizarTexto(valorBruto);

    if (decisao === "INIMIGA" && r.recepcao.tipoReal === "ALIADA") {
      definirStatusRadio("ERRO CRÍTICO", "vermelho");
      adicionarLog(`Rodada ${r.numero}: reportou mensagem aliada de ${r.recepcao.remetenteNome}!`, "erro");

      exibirTelaFinal({
        tipo: "RUIM",
        faixa: `FINAL RUIM • FALHA NA RODADA ${r.numero} DE ${RODADAS.length}`,
        carimbo: "EXPULSO DA INTELIGÊNCIA ALIADA",
        titulo: "FALSO ALARME NO BUNKER 44",
        subtitulo: "VOCÊ REPORTOU UMA TRANSMISSÃO LEGÍTIMA COMO INIMIGA",
        epilogoHtml: `
          <p>
            <strong>O alarme falso paralisou o setor.</strong> Ao classificar o despacho autêntico do
            <strong>${r.recepcao.remetenteNome}</strong> como sabotagem inimiga, o Comando Aliado abortou
            a operação de suprimentos e cortou o canal do Bunker 44.
          </p>
          <p>
            Antes do amanhecer, o Alto Comando revogou as credenciais do <strong>Cabo Arthur Vance</strong>
            e encerrou o posto de escuta.
          </p>
        `,
        autopsiaHtml: `<strong>Diagnóstico Criptográfico (Rodada ${r.numero}):</strong> ${r.recepcao.explicacao}`,
        textoBotao: "TENTAR NOVAMENTE →",
      });
      return;
    }

    if (decisao === "ALIADA" && r.recepcao.tipoReal === "INIMIGA") {
      definirStatusRadio("BUNKER COMPROMETIDO", "vermelho");
      adicionarLog(`Rodada ${r.numero}: deixou passar mensagem inimiga!`, "erro");

      exibirTelaFinal({
        tipo: "RUIM",
        faixa: `FINAL RUIM • FALHA NA RODADA ${r.numero} DE ${RODADAS.length}`,
        carimbo: "OPERAÇÃO COMPROMETIDA",
        titulo: "SINAL FANTASMA INFILTRADO",
        subtitulo: "UMA INTERCEPTAÇÃO INIMIGA FOI ACEITA COMO ALIADA",
        epilogoHtml: `
          <p>
            <strong>A armadilha funcionou.</strong> Ao validar como aliada uma transmissão que não pertencia nem ao
            Posto Alfa nem ao Posto Bravo, ordens falsas foram retransmitidas para a linha de frente.
          </p>
          <p>
            Minutos depois, a operação aliada caiu na emboscada antes mesmo do amanhecer e o
            <strong>Bunker 44</strong> entrou em alerta vermelho.
          </p>
        `,
        autopsiaHtml: `<strong>Diagnóstico Criptográfico (Rodada ${r.numero}):</strong> ${r.recepcao.explicacao}`,
        textoBotao: "REINICIAR TURNO →",
      });
      return;
    }

    if (decisao === "ALIADA" && r.recepcao.tipoReal === "ALIADA") {
      if (textoDigitado !== r.recepcao.textoOriginal) {
        definirStatusRadio("DECIFRAÇÃO INCORRETA", "vermelho");
        adicionarLog(`Rodada ${r.numero}: palavra decifrada incorreta ("${valorBruto || "vazio"}").`, "erro");

        exibirTelaFinal({
          tipo: "RUIM",
          faixa: `FINAL RUIM • FALHA NA RODADA ${r.numero} DE ${RODADAS.length}`,
          carimbo: "REGISTRO DE INTELIGÊNCIA INCORRETO",
          titulo: "TRADUÇÃO INVÁLIDA NO BUNKER 44",
          subtitulo: "A PALAVRA DECIFRADA NÃO CORRESPONDE AO SINAL ALIADO",
          epilogoHtml: `
            <p>
              <strong>O registro oficial saiu com o código errado.</strong> Embora a transmissão viesse de um posto aliado,
              você registrou <strong>"${valorBruto || "(em branco)"}"</strong> em vez da palavra real <strong>"${r.recepcao.textoOriginal}"</strong>.
            </p>
            <p>
              Com a instrução distorcida no relatório do <strong>Bunker 44</strong>, o turno foi anulado pelo Alto Comando.
            </p>
          `,
          autopsiaHtml: `<strong>Diagnóstico Criptográfico (Rodada ${r.numero}):</strong> ${r.recepcao.explicacao}`,
          textoBotao: "TENTAR NOVAMENTE →",
        });
        return;
      }

      adicionarLog(`Rodada ${r.numero}: "${r.recepcao.textoOriginal}" decifrada e confirmada como ALIADA!`, "ok");
      avancarOuVencer(
        "MENSAGEM ALIADA VERIFICADA!",
        `Excelente cálculo! Você decifrou "${r.recepcao.textoOriginal}" manualmente e autenticou ${r.recepcao.remetenteNome}.`,
        r.recepcao.explicacao
      );
      return;
    }

    adicionarLog(`Rodada ${r.numero}: interceptação inimiga identificada e reportada!`, "ok");
    avancarOuVencer(
      "AMEAÇA INIMIGA REPORTADA!",
      "Perfeito! Você verificou que nenhuma das duas chaves públicas aliadas gerou texto válido e bloqueou a sabotagem.",
      r.recepcao.explicacao
    );
  }

  function avancarOuVencer(tituloOk, msgOk, detalhe) {
    const ultimaRodada = estado.rodadaIdx === RODADAS.length - 1;

    if (ultimaRodada) {
      definirStatusRadio("MISSÃO CUMPRIDA", "verde");
      exibirTelaFinal({
        tipo: "BOM",
        faixa: "FINAL BOM • 4 DE 4 RODADAS CONCLUÍDAS",
        carimbo: "CONDECORADO • MISSÃO CUMPRIDA",
        titulo: "AMANHECER NO BUNKER 44",
        subtitulo: "TODAS AS TRANSMISSÕES PROTEGIDAS COM CRIPTOGRAFIA ASSIMÉTRICA",
        epilogoHtml: `
          <p>
            <strong>O amanhecer chegou ao Bunker 44 e a operação está salva.</strong> Durante toda a madrugada,
            o <strong>Cabo Arthur Vance</strong> cifrou cada ordem com a Chave Pública exata do destinatário —
            sobrevivendo inclusive ao blecaute sem calculadora — e bloqueou os sinais fantasmas do inimigo.
          </p>
          <p>
            Graças à sua precisão matemática, as ordens chegaram intactas a Londres e à Normandia.
          </p>
        `,
        autopsiaHtml: `<strong>Última Verificação (Rodada 4 — Sem Calculadora):</strong> ${detalhe}`,
        textoBotao: "JOGAR NOVAMENTE →",
      });
      return;
    }

    const proximaIdx = estado.rodadaIdx + 1;
    const vaiParaApagao = proximaIdx === 3;

    abrirModalResultado({
      carimbo: `RODADA ${RODADAS[estado.rodadaIdx].numero} CONCLUÍDA`,
      classeCarimbo: "carimbo-ok",
      titulo: tituloOk,
      mensagem: msgOk,
      detalhe,
      textoBotao: `IR PARA A RODADA ${proximaIdx + 1} →`,
      acao: () => {
        if (vaiParaApagao) {
          iniciarCinematicaApagao();
        } else {
          carregarRodada(proximaIdx);
        }
      },
    });
  }

  function abrirModalResultado({ carimbo, classeCarimbo, titulo, mensagem, detalhe, textoBotao, acao }) {
    desfocarAtivo();
    el.resCarimbo.textContent = carimbo;
    el.resCarimbo.className = `carimbo-modal ${classeCarimbo}`;
    el.resTitulo.textContent = titulo;
    el.resMensagem.textContent = mensagem;
    el.resDetalhe.textContent = detalhe;
    el.resBtnAcao.textContent = textoBotao;
    estado.acaoModalResultado = acao;
    el.modalResultado.classList.remove("oculto");
  }

  function ligarEventos() {
    if (el.btnIniciarIntro) {
      el.btnIniciarIntro.addEventListener("click", iniciarCinematicaIntro);
    }
    if (el.btnPularDireto) {
      el.btnPularDireto.addEventListener("click", encerrarCinematicaIntro);
    }
    if (el.btnPularIntro) {
      el.btnPularIntro.addEventListener("click", encerrarCinematicaIntro);
    }
    if (el.btnReverCinematica) {
      el.btnReverCinematica.addEventListener("click", iniciarCinematicaIntro);
    }
    if (el.audioIntro) {
      el.audioIntro.addEventListener("timeupdate", () => {
        atualizarQuadroIntro(el.audioIntro.currentTime);
      });
      el.audioIntro.addEventListener("ended", encerrarCinematicaIntro);
    }
    if (el.btnPularApagao) {
      el.btnPularApagao.addEventListener("click", encerrarCinematicaApagao);
    }
    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        if (el.cinematicaIntro && !el.cinematicaIntro.classList.contains("oculto")) {
          encerrarCinematicaIntro();
        } else if (el.cinematicaApagao && !el.cinematicaApagao.classList.contains("oculto")) {
          encerrarCinematicaApagao();
        }
      }
    });

    el.btnIntroContinuar.addEventListener("click", () => {
      AudioBunker.tentarTocar();
      mostrarTela("tutorial");
    });

    el.btnTutVoltarInicio.addEventListener("click", voltarParaInicioDireto);
    el.btnTutVoltarInicioRodape.addEventListener("click", voltarParaInicioDireto);
    el.btnTutorialContinuar.addEventListener("click", () => {
      AudioBunker.tentarTocar();
      iniciarNovaPartida();
    });

    el.btnTopoVoltarInicio.addEventListener("click", solicitarVoltaAoInicio);
    el.btnMesaVoltarInicio.addEventListener("click", solicitarVoltaAoInicio);
    el.btnMsgVoltarInicio.addEventListener("click", solicitarVoltaAoInicio);

    el.btnCancelarInicio.addEventListener("click", () => {
      el.modalConfirmarInicio.classList.add("oculto");
    });
    el.btnConfirmarVoltaInicio.addEventListener("click", voltarParaInicioDireto);

    el.btnFinalInicio.addEventListener("click", voltarParaInicioDireto);
    el.btnFinalJogarNovamente.addEventListener("click", iniciarNovaPartida);

    el.btnConfirmRespRevisar.addEventListener("click", () => {
      el.modalConfirmarResposta.classList.add("oculto");
      estado.acaoConfirmacaoResposta = null;
    });
    el.btnConfirmRespSim.addEventListener("click", () => {
      el.modalConfirmarResposta.classList.add("oculto");
      const fn = estado.acaoConfirmacaoResposta;
      estado.acaoConfirmacaoResposta = null;
      if (typeof fn === "function") {
        fn();
      }
    });

    el.tabMesa.addEventListener("click", () => abrirAba("mesa"));
    el.tabMensagem.addEventListener("click", () => abrirAba("mensagem"));
    el.btnAbrirAbaMsgEnvio.addEventListener("click", () => abrirAba("mensagem"));
    el.btnAbrirAbaMsgRecepcao.addEventListener("click", () => abrirAba("mensagem"));
    el.btnVoltarMesa.addEventListener("click", () => abrirAba("mesa"));

    el.popupMsgBtnOk.addEventListener("click", () => {
      el.popupMsgOverlay.classList.add("oculto");
    });

    el.btnEnviarRadio.addEventListener("click", solicitarEnvioDespacho);
    el.inputEnvioCifrado.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") {
        ev.preventDefault();
        solicitarEnvioDespacho();
      }
    });

    document.querySelectorAll('input[name="origem-recepcao"]').forEach((rad) => {
      rad.addEventListener("change", atualizarVisualOrigem);
    });
    el.btnConfirmarAnalise.addEventListener("click", solicitarAnaliseRecepcao);
    el.inputRecepcaoTexto.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") {
        ev.preventDefault();
        solicitarAnaliseRecepcao();
      }
    });

    el.resBtnAcao.addEventListener("click", () => {
      el.modalResultado.classList.add("oculto");
      const fn = estado.acaoModalResultado;
      estado.acaoModalResultado = null;
      if (typeof fn === "function") {
        fn();
      }
    });
    el.resBtnInicio.addEventListener("click", voltarParaInicioDireto);

    el.btnReverTutorial.addEventListener("click", () => {
      desfocarAtivo();
      el.modalRegras.classList.remove("oculto");
    });
    el.btnFecharRegras.addEventListener("click", () => {
      el.modalRegras.classList.add("oculto");
    });
    el.btnRegrasVoltarInicio.addEventListener("click", () => {
      el.modalRegras.classList.add("oculto");
      solicitarVoltaAoInicio();
    });
  }

  montarTabelaAlfabetica();
  configurarCalculadoraModular();
  configurarTutorial();
  AudioBunker.inicializarControles();
  ligarEventos();
})();
