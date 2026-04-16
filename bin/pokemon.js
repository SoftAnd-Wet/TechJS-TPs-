#!/usr/bin/env node
import { start } from "../src/game.js";
import { showDex } from "../src/dex.js";

const args = process.argv.slice(2);
const command = args[0];

function showHelp() {
    console.log(`
  Usage: pokemon <command>

  Commands:
    battle            Start a new battle
    dex <name-or-id>  Look up a Pokemon by name or Pokedex ID

  Options:
    --help, -h        Show this help message
    --version, -v     Show version number
  `);
}

if (command === "battle") {
    start();
} else if (command === "dex") {
    const nameOrId = args[1];
    if (!nameOrId) {
        console.log("  Usage: pokemon dex <name-or-id>");
        console.log("  Example: pokemon dex pikachu");
        process.exit(1);
    }
    showDex(nameOrId);
} else if (command === "--help" || command === "-h") {
    showHelp();
} else if (command === "--version" || command === "-v") {
    console.log("1.0.0");
} else if (!command) {
    showHelp();
} else {
    console.log(`  Unknown command: "${command}"`);
    console.log(`  Run pokemon --help for available commands`);
    process.exit(1);
}