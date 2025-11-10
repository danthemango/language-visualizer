const sumerianPhrase = {
  lines: [
    {
      symbols: [
        { glyph: "𒀭", translit: "an" },
        { glyph: "𒂗", translit: "en" },
        { glyph: "𒆠", translit: "ki" },
        { glyph: "𒁕", translit: "da" },
      ],
      words: [
        { indices: [0, 1], translit: "an-en", translationGroup: "god" },
        { indices: [2, 3], translit: "ki-da", translationGroup: "earth" }
      ]
    },
    {
      symbols: [
        { glyph: "𒀭", translit: "an" },
        { glyph: "𒈗", translit: "lugal" },
      ],
      words: [
        { indices: [0, 1], translit: "an-lugal", translationGroup: "king of heaven" }
      ]
    }
  ],
  translation: [
    {
      text: "god",
      fromWords: [{ line: 0, word: 0 }]
    },
    {
      text: "earth",
      fromWords: [{ line: 0, word: 1 }]
    },
    {
      text: "king of heaven",
      fromWords: [{ line: 1, word: 0 }]
    }
  ]
};

let currentWordIndex = -1;
const linesToShow = 2;

function render() {
  const container = document.getElementById("container");
  container.innerHTML = "";

  for (let i = 0; i < linesToShow && i < sumerianPhrase.lines.length; i++) {
    const line = sumerianPhrase.lines[i];
    const row = document.createElement("div");
    row.className = "row";

    const glyphCol = document.createElement("div");
    glyphCol.className = "column";
    line.symbols.forEach((sym, idx) => {
      const span = document.createElement("span");
      span.className = "glyph";
      span.textContent = sym.glyph;
      span.dataset.line = i;
      span.dataset.index = idx;
      glyphCol.appendChild(span);
    });

    const translitCol = document.createElement("div");
    translitCol.className = "column";
    line.symbols.forEach((sym, idx) => {
      const span = document.createElement("span");
      span.className = "translit";
      span.textContent = sym.translit;
      span.dataset.line = i;
      span.dataset.index = idx;
      translitCol.appendChild(span);
    });

    const translationCol = document.createElement("div");
    translationCol.className = "column translation";
    sumerianPhrase.translation.forEach((t, tIndex) => {
      if (t.fromWords.some(w => w.line === i)) {
        const span = document.createElement("span");
        span.textContent = t.text;
        span.dataset.translationIndex = tIndex;
        translationCol.appendChild(span);
        translationCol.appendChild(document.createTextNode(" "));
      }
    });

    row.appendChild(glyphCol);
    row.appendChild(translitCol);
    row.appendChild(translationCol);
    container.appendChild(row);
  }
}

function nextWord() {
  currentWordIndex = (currentWordIndex + 1) % sumerianPhrase.translation.length;
  render();
  highlightCurrent();
}

function highlightCurrent() {
  const current = sumerianPhrase.translation[currentWordIndex];
  document.querySelectorAll(".highlight").forEach(el => el.classList.remove("highlight"));

  current.fromWords.forEach(({ line, word }) => {
    const wordObj = sumerianPhrase.lines[line].words[word];
    wordObj.indices.forEach(idx => {
      document.querySelectorAll(`[data-line="${line}"][data-index="${idx}"]`)
        .forEach(el => el.classList.add("highlight"));
    });
    document.querySelectorAll(`[data-translation-index="${currentWordIndex}"]`)
      .forEach(el => el.classList.add("highlight"));
  });
}

render();
