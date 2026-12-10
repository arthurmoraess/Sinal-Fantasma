/* ==========================================================================
   SINAL FANTASMA — TRILHA SONORA 16-BIT DE ESPIONAGEM (WEB AUDIO SYNTH)
   Faixa Única: Código Enigma 44 (Lá Menor • 88 BPM — Infiltração e Morse)
   ========================================================================== */

const AudioBunker = (() => {
  const FAIXA_UNICA = {
    id: "enigma44",
    titulo: "Código Enigma 44 (16-bit Infiltração)",
    bpm: 88,
    baixo: [
      45, null, 45, 52, 45, null, 48, 47,
      41, null, 41, 48, 41, null, 45, 43,
      38, null, 38, 45, 38, null, 41, 40,
      40, null, 40, 47, 44, null, 47, 40,
    ],
    melodia: [
      64, null, null, 65, 64, null, 60, null,
      57, null, null, 60, 62, null, 64, null,
      65, null, 64, null, 62, null, 60, 59,
      56, null, null, 59, 64, null, null, null,
    ],
    arp: [
      57, 60, 64, 60, 57, 60, 64, 67,
      53, 57, 60, 57, 53, 57, 60, 64,
      50, 53, 57, 53, 50, 53, 57, 60,
      52, 56, 59, 62, 59, 56, 52, 47,
    ],
    morse: [
      1, 0, 0, 0, 1, 0, 1, 0,
      0, 0, 0, 0, 1, 0, 0, 0,
      1, 0, 0, 0, 1, 0, 1, 0,
      0, 0, 1, 0, 0, 0, 0, 0,
    ],
  };

  let ativo = true;
  let tocando = false;
  let narracaoAtiva = false;
  let passoAtual = 0;
  let timerId = null;
  let ctx = null;
  let masterGain = null;

  function midiParaFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function garantirContexto() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.22;
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === "suspended") {
      ctx.resume();
    }
    return true;
  }

  function tocarNota16Bit({ freq, tipo, duracao, ganho, detune = 0, filtroHz = 1800 }) {
    if (!ctx || !masterGain) return;
    const agora = ctx.currentTime;

    const osc = ctx.createOscillator();
    const filtro = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = tipo;
    osc.frequency.setValueAtTime(freq, agora);
    if (detune !== 0) {
      osc.detune.setValueAtTime(detune, agora);
    }

    filtro.type = "lowpass";
    filtro.frequency.setValueAtTime(filtroHz, agora);
    filtro.Q.setValueAtTime(1.4, agora);

    env.gain.setValueAtTime(0.0001, agora);
    env.gain.linearRampToValueAtTime(ganho, agora + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, agora + duracao);

    osc.connect(filtro);
    filtro.connect(env);
    env.connect(masterGain);

    osc.start(agora);
    osc.stop(agora + duracao + 0.02);
  }

  function tocarPulsoRelogio(accent) {
    if (!ctx || !masterGain) return;
    const agora = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.035);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filtro = ctx.createBiquadFilter();
    filtro.type = "bandpass";
    filtro.frequency.setValueAtTime(accent ? 1350 : 880, agora);

    const env = ctx.createGain();
    env.gain.setValueAtTime(accent ? 0.065 : 0.03, agora);
    env.gain.exponentialRampToValueAtTime(0.0001, agora + 0.035);

    noise.connect(filtro);
    filtro.connect(env);
    env.connect(masterGain);
    noise.start(agora);
  }

  function tocarQuedaEnergia() {
    if (!ativo) return;
    if (!garantirContexto() || !ctx || !masterGain) return;

    const agora = ctx.currentTime;

    const osc = ctx.createOscillator();
    const envOsc = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(120, agora);
    osc.frequency.exponentialRampToValueAtTime(520, agora + 0.28);
    osc.frequency.exponentialRampToValueAtTime(36, agora + 1.35);

    envOsc.gain.setValueAtTime(0.001, agora);
    envOsc.gain.linearRampToValueAtTime(0.32, agora + 0.15);
    envOsc.gain.exponentialRampToValueAtTime(0.0001, agora + 1.4);

    osc.connect(envOsc);
    envOsc.connect(masterGain);
    osc.start(agora);
    osc.stop(agora + 1.45);

    const bufferSize = Math.floor(ctx.sampleRate * 0.45);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const rajada = i < bufferSize * 0.25 ? 1 : 0.35;
      data[i] = (Math.random() * 2 - 1) * rajada * Math.exp(-i / (bufferSize * 0.4));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filtro = ctx.createBiquadFilter();
    filtro.type = "bandpass";
    filtro.frequency.setValueAtTime(1800, agora);

    const envNoise = ctx.createGain();
    envNoise.gain.setValueAtTime(0.35, agora + 0.12);
    envNoise.gain.exponentialRampToValueAtTime(0.0001, agora + 0.6);

    noise.connect(filtro);
    filtro.connect(envNoise);
    envNoise.connect(masterGain);
    noise.start(agora + 0.12);
  }

  function executarPasso() {
    if (!ativo || !tocando || narracaoAtiva) return;
    const i = passoAtual % 32;
    const durSemicolcheia = 60 / FAIXA_UNICA.bpm / 4;

    const notaBaixo = FAIXA_UNICA.baixo[i];
    if (notaBaixo !== null) {
      tocarNota16Bit({
        freq: midiParaFreq(notaBaixo),
        tipo: "triangle",
        duracao: durSemicolcheia * 1.85,
        ganho: 0.34,
        filtroHz: 540,
      });
    }

    const notaArp = FAIXA_UNICA.arp[i];
    if (notaArp !== null) {
      tocarNota16Bit({
        freq: midiParaFreq(notaArp),
        tipo: "sawtooth",
        duracao: durSemicolcheia * 0.95,
        ganho: 0.07,
        detune: -5,
        filtroHz: 1120,
      });
    }

    const notaMel = FAIXA_UNICA.melodia[i];
    if (notaMel !== null) {
      tocarNota16Bit({
        freq: midiParaFreq(notaMel),
        tipo: "square",
        duracao: durSemicolcheia * 2.2,
        ganho: 0.13,
        detune: 4,
        filtroHz: 1420,
      });
    }

    if (FAIXA_UNICA.morse[i] === 1 && i % 2 === 0) {
      tocarNota16Bit({
        freq: 880,
        tipo: "sine",
        duracao: durSemicolcheia * 0.5,
        ganho: 0.025,
        filtroHz: 1500,
      });
    }

    if (i % 2 === 0) {
      tocarPulsoRelogio(i % 4 === 2);
    }

    passoAtual = (passoAtual + 1) % 32;
  }

  function atualizarBotoesUI() {
    document.querySelectorAll(".btn-musica-toggle").forEach((btn) => {
      if (ativo && tocando) {
        btn.textContent = "♪ SOM: ON";
        btn.classList.add("musica-ativa");
      } else if (ativo) {
        btn.textContent = "♪ SOM: ON";
        btn.classList.remove("musica-ativa");
      } else {
        btn.textContent = "♪ SOM: OFF";
        btn.classList.remove("musica-ativa");
      }
      btn.title = ativo
        ? `Silenciar "${FAIXA_UNICA.titulo}"`
        : `Ativar "${FAIXA_UNICA.titulo}"`;
    });
  }

  function iniciarLoop() {
    pararLoop();
    const intervaloMs = (60 / FAIXA_UNICA.bpm / 4) * 1000;
    executarPasso();
    timerId = window.setInterval(executarPasso, intervaloMs);
  }

  function pararLoop() {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function tentarTocar() {
    if (!ativo || narracaoAtiva) return;
    if (!garantirContexto()) return;
    if (!tocando) {
      tocando = true;
      iniciarLoop();
    }
    atualizarBotoesUI();
  }

  function definirModoNarracao(emAndamento) {
    narracaoAtiva = Boolean(emAndamento);
    if (narracaoAtiva) {
      if (tocando) {
        tocando = false;
        pararLoop();
      }
    } else if (ativo) {
      tentarTocar();
    }
    atualizarBotoesUI();
  }

  function alternarSom() {
    if (ativo && tocando) {
      ativo = false;
      tocando = false;
      pararLoop();
    } else {
      ativo = true;
      narracaoAtiva = false;
      tentarTocar();
    }
    atualizarBotoesUI();
  }

  function inicializarControles() {
    document.querySelectorAll(".btn-musica-toggle").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        alternarSom();
      });
    });

    const desbloquearNaPrimeiraInteracao = () => {
      if (ativo && !tocando && !narracaoAtiva) {
        tentarTocar();
      }
      document.removeEventListener("pointerdown", desbloquearNaPrimeiraInteracao);
      document.removeEventListener("keydown", desbloquearNaPrimeiraInteracao);
    };

    document.addEventListener("pointerdown", desbloquearNaPrimeiraInteracao, { passive: true });
    document.addEventListener("keydown", desbloquearNaPrimeiraInteracao, { passive: true });

    atualizarBotoesUI();
  }

  return {
    inicializarControles,
    tentarTocar,
    alternarSom,
    definirModoNarracao,
    tocarQuedaEnergia,
  };
})();
