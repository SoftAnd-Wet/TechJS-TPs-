import chalk from "chalk";
import { calcDamage, typeMultiplier } from "./combat.js";
import { showBattleScreen, pause } from "./display.js";
import { askNumber, closeInput } from "./input.js";

async function playerTurn(player, cpu) {
    console.log(chalk.bold("  What will you do?"));
    console.log(chalk.green("  [1]") + " Fight");
    console.log(chalk.red("  [2]") + " Run");
    console.log();

    const action = await askNumber("  Choice: ", 1, 2);
    if (action === 2) {
        console.log(chalk.yellow("\n  Got away safely!\n"));
        closeInput();
        process.exit(0);
    }

    console.log(chalk.bold("\n  Your moves:"));
    player.moves.forEach((mv, i) => {
        console.log(
            chalk.green(`    [${i + 1}]`) +
            ` ${mv.name.padEnd(22)} ` +
            chalk.gray(`pwr:${String(mv.power).padEnd(4)} type:${mv.type.padEnd(10)} acc:${mv.accuracy}%`)
        );
    });
    console.log();

    const moveIdx = await askNumber("  Move: ", 1, 4);
    const move = player.moves[moveIdx - 1];

    if (Math.random() * 100 >= move.accuracy) {
        console.log(chalk.gray(`\n  >> ${player.name.toUpperCase()} used ${move.name}... but it missed!`));
        await pause(1500);
        return;
    }

    const { damage, mult } = calcDamage(player, move, cpu);
    cpu.currentHP = Math.max(0, cpu.currentHP - damage);

    const fx = mult > 1 ? chalk.bold.red(" Super effective!") : mult < 1 ? chalk.gray(" Not very effective...") : "";
    console.log(chalk.yellow(`\n  >> ${player.name.toUpperCase()} used ${move.name}! `) + chalk.bold(`Dealt ${damage} damage.`) + fx);
    await pause(1500);
}

function cpuTurn(cpu, player) {
    let best = null, bestScore = -1;
    for (const move of cpu.moves) {
        const score = move.power * typeMultiplier(move.type, player.types);
        if (score > bestScore) { bestScore = score; best = move; }
    }

    if (Math.random() * 100 >= best.accuracy) {
        console.log(chalk.gray(`  >> ${cpu.name.toUpperCase()} used ${best.name}... but it missed!`));
        return;
    }

    const { damage, mult } = calcDamage(cpu, best, player);
    player.currentHP = Math.max(0, player.currentHP - damage);

    const fx = mult > 1 ? chalk.bold.red(" Super effective!") : mult < 1 ? chalk.gray(" Not very effective...") : "";
    console.log(chalk.cyan(`  >> ${cpu.name.toUpperCase()} used ${best.name}! `) + chalk.bold(`Dealt ${damage} damage.`) + fx);
}

export async function battle(player, cpu) {
    while (player.currentHP > 0 && cpu.currentHP > 0) {
        showBattleScreen(player, cpu);
        await playerTurn(player, cpu);
        if (cpu.currentHP <= 0) break;

        showBattleScreen(player, cpu);
        console.log(chalk.gray("  CPU is thinking...\n"));
        await pause(1000);
        cpuTurn(cpu, player);
        await pause(1500);
    }

    showBattleScreen(player, cpu);
    if (player.currentHP <= 0) {
        console.log(chalk.red.bold("  ✗ You lost... better luck next time!\n"));
    } else {
        console.log(chalk.green.bold("  ✓ You won! Congratulations!\n"));
    }
    closeInput();
}