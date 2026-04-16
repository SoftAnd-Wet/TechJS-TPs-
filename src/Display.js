import chalk from "chalk";

export function hpBar(current, max, width = 20) {
    const filled = Math.max(0, Math.round((current / max) * width));
    const pct = Math.round((current / max) * 100);
    const bar = "█".repeat(filled) + "░".repeat(width - filled);
    const colored =
        pct > 50 ? chalk.green(bar) : pct > 20 ? chalk.yellow(bar) : chalk.red(bar);
    return `${colored} ${chalk.bold(current)}/${max}`;
}

export function showBattleScreen(player, cpu) {
    console.clear();
    console.log(chalk.bold.red("╔══════════════════════════════════════════╗"));
    console.log(chalk.bold.red("║") + chalk.bold.white("        ⚡  POKEMON  BATTLE  ⚡           ") + chalk.bold.red("║"));
    console.log(chalk.bold.red("╠══════════════════════════════════════════╣"));
    console.log(chalk.bold.red("║") + chalk.cyan(`  CPU: ${cpu.name.toUpperCase().padEnd(16)}`) + chalk.gray(`[${cpu.types.join("/").padEnd(13)}]`) + chalk.bold.red("║"));
    console.log(chalk.bold.red("║") + `  HP:  ${hpBar(cpu.currentHP, cpu.maxHP)}` + "           " + chalk.bold.red("║"));
    console.log(chalk.bold.red("║") + " ".repeat(42) + chalk.bold.red("║"));
    console.log(chalk.bold.red("║") + chalk.yellow(`  YOU: ${player.name.toUpperCase().padEnd(16)}`) + chalk.gray(`[${player.types.join("/").padEnd(13)}]`) + chalk.bold.red("║"));
    console.log(chalk.bold.red("║") + `  HP:  ${hpBar(player.currentHP, player.maxHP)}` + "           " + chalk.bold.red("║"));
    console.log(chalk.bold.red("╚══════════════════════════════════════════╝"));
    console.log();
}

export function showStarterCard(mon, index) {
    const typeColors = { fire: chalk.red, water: chalk.blue, grass: chalk.green,
        electric: chalk.yellow, psychic: chalk.magenta, normal: chalk.white,
        poison: chalk.magenta, ground: chalk.yellow, rock: chalk.gray,
        ice: chalk.cyan, dragon: chalk.blue, dark: chalk.gray,
        steel: chalk.gray, fairy: chalk.magenta, ghost: chalk.magenta,
        bug: chalk.green, fighting: chalk.red, flying: chalk.cyan };

    const typeStr = mon.types.map((t) => {
        const fn = typeColors[t] || chalk.white;
        return fn.bold(t.toUpperCase());
    }).join(chalk.gray("/"));

    console.log(chalk.bold(`  [${index + 1}] `) + chalk.bold.white(mon.name.toUpperCase()) + "  " + typeStr);
    console.log(chalk.gray(`      HP:${mon.maxHP}  ATK:${mon.attack}  DEF:${mon.defense}  SpA:${mon.specialAttack}  SpD:${mon.specialDefense}  SPD:${mon.speed}`));
    console.log(chalk.gray("      Moves: ") + mon.moves.map((m) => chalk.italic(m.name)).join(", "));
    console.log();
}

export function pause(ms) {
    return new Promise((res) => setTimeout(res, ms));
}