# 📻 Sinal Fantasma — Bunker 44

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Pixel Art](https://img.shields.io/badge/Style-Pixel_Art_16--bit-8B5CF6?style=for-the-badge)

**Sinal Fantasma — Bunker 44** é um *Serious Game* 2D com estética **Pixel Art** ambientado na Segunda Guerra Mundial (1944), desenvolvido para ensinar e praticar os fundamentos da **criptografia assimétrica (RSA)** e da **aritmética modular** de forma manual e interativa.

Projeto desenvolvido para a disciplina de **Resolução Discreta de Problemas** (CESUPA), ministrada pelo **Prof. Pedro Girotto**.

---

## 🎯 Sobre o Jogo

No papel de um operador de rádio aliado isolado no **Bunker 44**, o jogador precisa manter a comunicação segura com os postos aliados e identificar interceptações inimigas ao longo de **4 rodadas**. Em vez de automatizar os cálculos, o jogo desafia o jogador a realizar o processo criptográfico manualmente com o apoio de ferramentas didáticas integradas à mesa de operação.

### ✨ Principais Funcionalidades
- **Tutorial Interativo:** Passo a passo guiado demonstrando cifragem, decifragem e autenticação antes do início da partida.
- **Criptografia RSA Manual:** Cálculos reais utilizando exponenciação modular ($C = M^e \bmod n$ e $M = C^e \bmod n$) com números manejáveis manualmente.
- **Calculadora Modular Auxiliar:** Visor em Pixel Art na barra lateral para calcular $Base^{Exp} \bmod n$ sem automatizar o preenchimento das respostas.
- **Sistema de Mensagens e Histórico:** Aba dedicada para leitura de despachos, carimbos de classificação e consulta ao histórico do turno.
- **Trilha Sonora Chiptune 16-bit:** Músicas clássicas em domínio público arranjadas em estilo retrô SNES/Mega Drive.

---

## 🔐 Fundamentos Matemáticos (RSA Didático)

Para tornar os cálculos viáveis durante o jogo mantendo o rigor matemático do algoritmo RSA, são utilizados os seguintes parâmetros:

### 1. Tabela de Codificação Alfabética
Cada letra é convertida em um valor numérico de **$A = 02$** até **$Z = 27$**. A numeração inicia em `02` porque, na aritmética modular do RSA, $0^e \equiv 0 \pmod n$ e $1^e \equiv 1 \pmod n$ para qualquer chave, o que revelaria essas letras sem cifragem.

### 2. Chaves dos Postos Aliados

| Posto Aliado | Primos ($p, q$) | Módulo ($n = p \cdot q$) | Chave Pública ($e, n$) | Chave Privada ($d, n$) |
| :--- | :---: | :---: | :---: | :---: |
| **Posto Alfa (Londres)** | $p = 3,\; q = 11$ | $33$ | $(e = 3,\; n = 33)$ | $(d = 7,\; n = 33)$ |
| **Posto Bravo (Normandia)** | $p = 3,\; q = 17$ | $51$ | $(e = 5,\; n = 51)$ | $(d = 13,\; n = 51)$ |

### 3. Dinâmica das Etapas
1. **Etapa 1 — Envio (Cifragem):** O jogador seleciona a chave pública do posto destinatário, calcula cada bloco de 3 letras (ex.: `MAR`, `SUL`, `RIO`, `FIM`) usando $C = M^e \bmod n$ e digita os valores cifrados no rádio.
2. **Etapa 2 — Recepção (Decifragem e Autenticação):** Ao receber blocos numéricos pelo rádio, o jogador testa a verificação com as chaves aliadas ($M = C^e \bmod n$), digita a palavra decifrada (ex.: `LUZ`, `SOL`) e decide se a transmissão é **Aliada** ou uma **Interceptação Inimiga**.

---

## 🎵 Trilha Sonora (16-bit)

O jogo conta com duas faixas em formato `.wav` (domínio público) arranjadas em 16-bit:
- **Faixa Padrão:** *Na Gruta do Rei da Montanha* (*In the Hall of the Mountain King* — Edvard Grieg, 1875).
- **Faixa Alternativa:** *Korobeiniki* (Folclore Russo, 1861).

---

## 📁 Estrutura do Projeto

```text
sinal-fantasma-bunker-44/
├── index.html                            # Estrutura das telas (Intro, Tutorial e Mesa de Operações)
├── style.css                             # Estilização retrô 2D em Pixel Art
├── crypto.js                             # Lógica matemática do RSA (exponenciação modular e chaves)
├── audio.js                              # Controle da trilha sonora 16-bit e efeitos sonoros
├── script.js                             # Fluxo das 4 rodadas, aba de mensagens e condições de vitória/derrota
└── assets/
    ├── cenario-bunker.png                # Cenário em Pixel Art do Bunker 44
    ├── trilha-mountain-king-16bit.wav    # Trilha sonora padrão (16-bit)
    └── trilha-korobeiniki-16bit.wav      # Trilha sonora alternativa (16-bit)