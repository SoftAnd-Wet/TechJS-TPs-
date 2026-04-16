import chalk from "chalk";
import ora from "ora";
import { fetchPokemon } from "./Api.js";

export async function showDex(nameOrId) {
    const spinner = ora(`Looking up ${nameOrId}...`).start();
    try {
        const mon = await fetchPokemon(nameOrId.toLowerCase());
        spinner.stop();

        const types = mon.types.map((t) => chalk.bold.cyan(t.type.name.toUpperCase())).join(chalk.gray(" / "));
        const stats = mon.stats;

        console.log();
        console.log(chalk.bold.yellow(`  #${String(mon.id).padStart(4, "0")}  ${mon.name.toUpperCase()}`));
        console.log(chalk.gray(`  Type: `) + types);
        console.log(chalk.gray(`  Height: `) + `${mon.height / 10}m   ` + chalk.gray(`Weight: `) + `${mon.weight / 10}kg`);
        console.log();
        console.log(chalk.bold("  Base Stats:"));
        const statNames = ["HP", "Attack", "Defense", "Sp. Atk", "Sp. Def", "Speed"];
        stats.forEach((s, i) => {
            const bar = chalk.green("▓".repeat(Math.floor(s.base_stat / 5))) + chalk.gray("░".repeat(20 - Math.floor(s.base_stat / 5)));
            console.log(`    ${statNames[i].padEnd(8)} ${String(s.base_stat).padStart(3)}  ${bar}`);
        });
        console.log();
        console.log(chalk.bold("  Abilities:"));
        mon.abilities.forEach((a) => {
            const hidden = a.is_hidden ? chalk.gray(" (hidden)") : "";
            console.log(`    • ${a.ability.name}${hidden}`);
        });
        console.log();
    } catch (err) {
        spinner.fail(chalk.red(`Pokemon "${nameOrId}" not found.`));
        process.exit(1);
    }
}