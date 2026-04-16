import { fetchPokemon, fetchFourMoves } from "./Api.js";

export function calcStat(base, level = 100) {
    const iv = Math.floor(Math.random() * 32);
    return Math.floor(0.01 * (2 * base + iv) * level + 10);
}

export function calcHP(base, level = 100) {
    const iv = Math.floor(Math.random() * 32);
    return Math.floor(0.01 * (2 * base + iv) * level + level + 10);
}

export async function buildMon(raw) {
    const moves = await fetchFourMoves(raw);
    const mon = {
        name: raw.name,
        types: raw.types.map((t) => t.type.name),
        maxHP: calcHP(raw.stats[0].base_stat),
        attack: calcStat(raw.stats[1].base_stat),
        defense: calcStat(raw.stats[2].base_stat),
        specialAttack: calcStat(raw.stats[3].base_stat),
        specialDefense: calcStat(raw.stats[4].base_stat),
        speed: calcStat(raw.stats[5].base_stat),
        moves,
    };
    mon.currentHP = mon.maxHP;
    return mon;
}

export async function getRandomMon() {
    while (true) {
        try {
            const id = Math.floor(Math.random() * 1025) + 1;
            const raw = await fetchPokemon(id);
            return await buildMon(raw);
        } catch { /* retry */ }
    }
}