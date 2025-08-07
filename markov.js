/** Textual markov chain generator */

class MarkovMachine {
  /** build markov machine; read in text. */
  constructor(text) {
    let words = text.split(/[ \r\n]+/);
    this.words = words.filter((c) => c !== "");
    this.makeChains();
  }

  /** set markov chains:
   *
   *  for text of "the cat in the hat", chains will be
   *  {"the": ["cat", "hat"], "cat": ["in"], "in": ["the"], "hat": [null]} */
  makeChains() {
    const chains = new Map();

    for (let i = 0; i < this.words.length; i++) {
      const word = this.words[i];
      const nextWord = this.words[i + 1] || null;

      if (chains.has(word)) {
        chains.get(word).push(nextWord);
      } else {
        chains.set(word, [nextWord]);
      }
    }

    this.chains = chains;
  }

  /** return random text from chains */
  makeText(numWords = 100) {
    if (!this.words.length) return "";

    let keys = Array.from(this.chains.keys());
    let key = keys[Math.floor(Math.random() * keys.length)];
    let output = [];

    while (output.length < numWords && key !== null) {
      output.push(key);
      let nextWords = this.chains.get(key);
      key = nextWords[Math.floor(Math.random() * nextWords.length)];
    }

    return output.join(" ");
  }
}

// If you're testing in Node REPL or another file
module.exports = { MarkovMachine };
