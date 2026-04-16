import { createInterface } from "node:readline";

let rl = null;

function getRL() {
    if (!rl) {
        rl = createInterface({ input: process.stdin, output: process.stdout });
    }
    return rl;
}

export const ask = (q) => new Promise((resolve) => getRL().question(q, resolve));

export async function askNumber(question, min, max) {
    while (true) {
        const input = await ask(question);
        const num = parseInt(input);
        if (!isNaN(num) && num >= min && num <= max) return num;
        console.log(`  Please enter a number between ${min} and ${max}.`);
    }
}

export function closeInput() {
    if (rl) { rl.close(); rl = null; }
}