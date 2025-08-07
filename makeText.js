/** Command-line tool to generate Markov text. */

const fs = require("fs");
const axios = require("axios");
const { MarkovMachine } = require("./markov");

/** Generate and print text from Markov machine */
function generateText(text) {
  let mm = new MarkovMachine(text);
  console.log(mm.makeText());
}

/** Make Markov machine from a file */
function makeTextFromFile(path) {
  fs.readFile(path, "utf8", (err, data) => {
    if (err) {
      console.error(`Error reading file "${path}":`, err.message);
      process.exit(1);
    } else {
      generateText(data);
    }
  });
}

/** Make Markov machine from a URL */
async function makeTextFromURL(url) {
  try {
    const res = await axios.get(url);
    generateText(res.data);
  } catch (err) {
    console.error(`Error fetching URL "${url}":`, err.message);
    process.exit(1);
  }
}

// Main execution
const [method, source] = process.argv.slice(2);

if (method === "file") {
  makeTextFromFile(source);
} else if (method === "url") {
  makeTextFromURL(source);
} else {
  console.error("Usage: node makeText.js [file|url] [path|url]");
  process.exit(1);
}
