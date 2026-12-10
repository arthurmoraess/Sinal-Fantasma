/**
 * crypto.js
 * Módulo de Criptografia Assimétrica Didática Manual (RSA) — Jogo "Sinal Fantasma"
 *
 * Mapeamento alfabético manual: A = 2, B = 3, ..., Z = 27
 * (Começa em 2 porque no RSA 0^e = 0 e 1^e = 1 em qualquer chave.)
 *
 * Chaves didáticas manejáveis manualmente:
 *  - Posto Alfa (Londres):    p = 3, q = 11 -> n = 33, phi = 20 -> Pública (e=3, n=33), Privada (d=7, n=33)
 *  - Posto Bravo (Normandia): p = 3, q = 17 -> n = 51, phi = 32 -> Pública (e=5, n=51), Privada (d=13, n=51)
 *  - Inimigo (Eixo):          p = 5, q = 11 -> n = 55, phi = 40 -> Pública (e=3, n=55), Privada (d=27, n=55)
 */

const CryptoRSA = (() => {
  const ALFABETO = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  const CHAVES = {
    ALFA: { e: 3, d: 7, n: 33 },
    BRAVO: { e: 5, d: 13, n: 51 },
    INIMIGO: { e: 3, d: 27, n: 55 }
  };

  const KEYS = {
    ALFA: {
      id: "ALFA",
      nome: "Posto Alfa (Londres)",
      sigla: "ALFA",
      publica: { e: 3, n: 33 },
      privada: { d: 7, n: 33 },
      primos: "p=3, q=11"
    },
    BRAVO: {
      id: "BRAVO",
      nome: "Posto Bravo (Normandia)",
      sigla: "BRAVO",
      publica: { e: 5, n: 51 },
      privada: { d: 13, n: 51 },
      primos: "p=3, q=17"
    },
    INIMIGO: {
      id: "INIMIGO",
      nome: "Interceptador Inimigo",
      sigla: "EIXO",
      publica: { e: 3, n: 55 },
      privada: { d: 27, n: 55 },
      primos: "Desconhecidos"
    }
  };

  function modPow(base, exp, mod) {
    let resultado = 1;
    let b = ((base % mod) + mod) % mod;
    let e = exp;

    while (e > 0) {
      if (e % 2 === 1) {
        resultado = (resultado * b) % mod;
      }
      e = Math.floor(e / 2);
      b = (b * b) % mod;
    }
    return resultado;
  }

  function normalizarTexto(texto) {
    return String(texto || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z]/g, "")
      .toUpperCase();
  }

  function letraParaNumero(letra) {
    const idx = ALFABETO.indexOf(String(letra).toUpperCase());
    return idx === -1 ? null : idx + 2;
  }

  function numeroParaLetra(num) {
    if (!Number.isInteger(num) || num < 2 || num > 27) {
      return null;
    }
    return ALFABETO[num - 2];
  }

  function resolverChave(chaveOuId) {
    if (typeof chaveOuId === "string") {
      return CHAVES[chaveOuId] || null;
    }
    return chaveOuId || null;
  }

  function criptografarComPublica(palavra, chaveOuId) {
    const k = resolverChave(chaveOuId);
    const limpa = normalizarTexto(palavra);
    return Array.from(limpa).map((ch) => {
      const m = letraParaNumero(ch);
      return modPow(m, k.e, k.n);
    });
  }

  function selarComPrivada(palavra, chaveOuId) {
    const k = resolverChave(chaveOuId);
    const limpa = normalizarTexto(palavra);
    return Array.from(limpa).map((ch) => {
      const m = letraParaNumero(ch);
      return modPow(m, k.d, k.n);
    });
  }

  function descriptografarBlocosComPublica(blocos, chaveOuId) {
    const k = resolverChave(chaveOuId);
    const numeros = blocos.map((c) => modPow(c, k.e, k.n));
    const leitura = numeros
      .map((val) => {
        const letra = numeroParaLetra(val);
        return letra ? letra : `[${val}?]`;
      })
      .join("");
    return { numeros, leitura };
  }

  function formatarBlocos(blocos) {
    return blocos.map((num) => String(num).padStart(2, "0")).join(" ");
  }

  function parseBlocosDigitados(entrada) {
    const texto = String(entrada || "").trim();
    if (!texto) return null;
    if (/[a-zA-Z]/.test(texto)) return null;

    const partes = texto.match(/\d+/g);
    if (!partes || partes.length === 0) return null;

    return partes.map((parte) => parseInt(parte, 10));
  }

  function obterTabelaAlfabetica() {
    return Array.from(ALFABETO).map((letra, idx) => ({
      letra,
      numero: idx + 2
    }));
  }

  return {
    ALFABETO,
    CHAVES,
    KEYS,
    modPow,
    normalizarTexto,
    letraParaNumero,
    numeroParaLetra,
    criptografarComPublica,
    criptografarPalavraComPublica: criptografarComPublica,
    selarComPrivada,
    selarPalavraComPrivada: selarComPrivada,
    descriptografarBlocosComPublica,
    formatarBlocos,
    parseBlocosDigitados,
    obterTabelaAlfabetica
  };
})();
