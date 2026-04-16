import chalk from "chalk";
import ora from "ora";
import { getRandomMon } from "./stats.js";
import { showStarterCard, pause } from "./display.js";
import { askNumber, closeInput } from "./input.js";
import { battle } from "./battle.js";

async function pickStarter(pool) {
    console.log(chalk.bold.yellow("\n  Three Pokemon appear! Choose your partner:\n"));
    pool.forEach((mon, i) => showStarterCard(mon, i));
    const pick = await askNumber("  Your choice (1-3): ", 1, 3);
    const chosen = pool[pick - 1];
    console.log(chalk.green(`\n  You chose ${chalk.bold(chosen.name.toUpperCase())}!\n`));
    return chosen;
}

export async function start() {
    console.clear();
    console.log(chalk.bold.red("╔══════════════════════════════════════╗"));
    console.log(chalk.bold.red("║") + chalk.bold.white("    ⚡  POKEMON  CLI  BATTLE  ⚡       ") + chalk.bold.red(" ║"));
    console.log(chalk.bold.red("╚══════════════════════════════════════╝\n"));

    const spinner = ora({ text: "Loading Pokemon from the wild...", color: "yellow" }).start();

    let p1, p2, p3, cpuMon;
    try {
        [p1, p2, p3, cpuMon] = await Promise.all([
            getRandomMon(), getRandomMon(), getRandomMon(), getRandomMon(),
        ]);
        spinner.succeed(chalk.green("Pokemon loaded!"));
    } catch (err) {
        spinner.fail("Failed to load Pokemon. Check your connection.");
        process.exit(1);
    }

    const player = await pickStarter([p1, p2, p3]);
    console.log(chalk.cyan(`  CPU sends out ${chalk.bold(cpuMon.name.toUpperCase())}!\n`));
    await pause(1500);

    await battle(player, cpuMon);
}