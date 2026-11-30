/* global process, console */
let input = "";
process.stdin.on("data", (chunk) => (input += chunk));
process.stdin.on("end", () => {
  const data = JSON.parse(input);
  const cost = data.cost?.total_cost_usd ?? 0;
  console.log("Cost: $" + cost.toFixed(2));
});