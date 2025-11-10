const sentences = [
    {
        lines: [
            {
                words: [
                    {
                        symbols: [
                            { glyph: "𒀭", translit: "an" },
                            { glyph: "𒂗", translit: "en" }
                        ],
                    },
                    {
                        symbols: [
                            { glyph: "𒆠", translit: "ki" },
                            { glyph: "𒁕", translit: "da" }
                        ],
                    }
                ]
            },
            {
                words: [
                    {
                        symbols: [
                            { glyph: "𒀭", translit: "an" },
                            { glyph: "𒈗", translit: "lugal" }
                        ],
                    }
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
    }
]

function render(highlightPosition) {
    const container = document.getElementById("container");
    if (!container) return;
    container.innerHTML = "";

    // For each sentence, render a left column of lines/words and a right column with the sentence translation.
    sentences.forEach((sentence, sIndex) => {
        const sentenceRow = document.createElement("div");
        sentenceRow.className = "sentence-row";

        const linesContainer = document.createElement("div");
        linesContainer.className = "lines";

        // render lines and words on the left
        sentence.lines.forEach((line, lineIndex) => {
            const lineDiv = document.createElement("div");
            lineDiv.className = "line";

            line.words.forEach((word, wIndex) => {
                const wordDiv = document.createElement("div");
                wordDiv.className = "word";

                const glyphBlock = document.createElement("div");
                glyphBlock.className = "glyph-block";

                word.symbols.forEach((sym, idx) => {
                    const pair = document.createElement("div");
                    pair.className = "glyph-pair";
                    pair.dataset.sentence = sIndex;
                    pair.dataset.line = lineIndex;
                    pair.dataset.word = wIndex;
                    pair.dataset.index = idx;

                    const glyphSpan = document.createElement("span");
                    glyphSpan.className = "glyph";
                    glyphSpan.textContent = sym.glyph;

                    const translitSpan = document.createElement("span");
                    translitSpan.className = "translit";
                    translitSpan.textContent = sym.translit + (idx < word.symbols.length - 1 ? "-" : "");

                    pair.appendChild(glyphSpan);
                    pair.appendChild(translitSpan);
                    glyphBlock.appendChild(pair);
                });

                wordDiv.appendChild(glyphBlock);
                lineDiv.appendChild(wordDiv);
            });

            linesContainer.appendChild(lineDiv);
        });

        // build the sentence-level translation on the right
        const sentenceTrans = document.createElement("div");
        sentenceTrans.className = "sentence-translation";
        sentenceTrans.dataset.sentence = sIndex;

        sentence.translation.forEach((t, tIndex) => {
            const span = document.createElement("span");
            // Capitalize the first translation piece's first letter
            if (tIndex === 0) {
                span.textContent = t.text.charAt(0).toUpperCase() + t.text.slice(1);
            } else {
                span.textContent = t.text;
            }
            span.dataset.sentence = sIndex;
            span.dataset.translationIndex = tIndex;
            span.className = "trans-piece";
            sentenceTrans.appendChild(span);
            // add a space between pieces
            if (tIndex < sentence.translation.length - 1) sentenceTrans.appendChild(document.createTextNode(" "));
        });
        // append a terminating period if translation doesn't already end with punctuation
        const lastText = sentenceTrans.textContent.trim();
        if (lastText && !/[.!?]$/.test(lastText)) {
            sentenceTrans.appendChild(document.createTextNode("."));
        }

        sentenceRow.appendChild(linesContainer);
        sentenceRow.appendChild(sentenceTrans);
        container.appendChild(sentenceRow);
    });

    // Optionally highlight a specific word after rendering
    if (highlightPosition) highlightCurrent(highlightPosition);
}

// use -1 to indicate that nothing is being highlighted
let wordIndex = -1;

// return the sentence, line, and word index based on the global word index
function getPosition(index) {
    if (index < 0) return null;
    let count = 0;
    for (let s = 0; s < sentences.length; s++) {
        const sentence = sentences[s];
        for (let l = 0; l < sentence.lines.length; l++) {
            const line = sentence.lines[l];
            for (let w = 0; w < line.words.length; w++) {
                if (count === index) {
                    return { sentenceIndex: s, lineIndex: l, wordIndex: w };
                }
                count++;
            }
        }
    }
    return null;
}

function nextWord() {
    // Move to the next word, wrapping around if necessary
    wordIndex++;
    const position = getPosition(wordIndex);
    if (!position) {
        // wrapped past end, reset
        wordIndex = -1;
        render();
        return;
    }
    render(position);
    highlightCurrent(position);
}

function highlightCurrent(position) {
    if (!position) return;
    const sentence = sentences[position.sentenceIndex];
    const currentWord = sentence.lines[position.lineIndex].words[position.wordIndex];

    document.querySelectorAll(".highlight").forEach(el => el.classList.remove("highlight"));

    // Highlight glyph pairs for the current word
    currentWord.symbols.forEach((_, idx) => {
        document.querySelectorAll(`[data-sentence="${position.sentenceIndex}"][data-line="${position.lineIndex}"][data-word="${position.wordIndex}"][data-index="${idx}"]`)
            .forEach(el => el.classList.add("highlight"));
    });

    // Highlight any translation spans that reference this word
    sentence.translation.forEach((t, tIndex) => {
        if (t.fromWords.some(w => w.line === position.lineIndex && w.word === position.wordIndex)) {
            document.querySelectorAll(`[data-sentence="${position.sentenceIndex}"][data-translation-index="${tIndex}"]`)
                .forEach(el => el.classList.add("highlight"));
        }
    });
}

render();
