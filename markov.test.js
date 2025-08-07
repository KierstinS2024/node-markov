const { MarkovMachine } = require("./markov");

describe("MarkovMachine", () => {
  const text = "the cat in the hat";
  let mm;

  beforeEach(() => {
    mm = new MarkovMachine(text);
  });

  test("chains should be correctly built", () => {
    const chains = mm.chains;
    expect(chains.get("the")).toEqual(expect.arrayContaining(["cat", "hat"]));
    expect(chains.get("cat")).toEqual(["in"]);
    expect(chains.get("in")).toEqual(["the"]);
    expect(chains.get("hat")).toEqual([null]);
  });

  test("makeText returns a string", () => {
    const out = mm.makeText(10);
    expect(typeof out).toBe("string");
  });

  test("makeText doesn't exceed numWords", () => {
    const out = mm.makeText(5).split(" ");
    expect(out.length).toBeLessThanOrEqual(5);
  });

  test("empty input produces empty chains", () => {
    const mm2 = new MarkovMachine("");
    expect(mm2.chains.size).toBe(0);
  });

  test("single-word input has null next word", () => {
    const mm3 = new MarkovMachine("hello");
    expect(mm3.chains.get("hello")).toEqual([null]);
  });
});
