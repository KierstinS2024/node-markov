const { MarkovMachine } = require("./markov");

let mm = new MarkovMachine("the cat in the hat is in the hat");
console.log(mm.makeText(20));
