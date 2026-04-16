const SUPER_EFFECTIVE = {
    fire: ["grass","ice","bug","steel"], water: ["fire","ground","rock"],
    grass: ["water","ground","rock"], electric: ["water","flying"],
    ice: ["grass","ground","flying","dragon"], fighting: ["normal","ice","rock","dark","steel"],
    poison: ["grass","fairy"], ground: ["fire","electric","poison","rock","steel"],
    flying: ["grass","fighting","bug"], psychic: ["fighting","poison"],
    bug: ["grass","psychic","dark"], rock: ["fire","ice","flying","bug"],
    ghost: ["psychic","ghost"], dragon: ["dragon"], dark: ["psychic","ghost"],
    steel: ["ice","rock","fairy"], fairy: ["fighting","dragon","dark"], normal: [],
};

const NOT_VERY = {
    fire: ["fire","water","rock","dragon"], water: ["water","grass","dragon"],
    grass: ["fire","grass","poison","flying","bug","dragon","steel"],
    electric: ["electric","grass","dragon"], ice: ["water","ice"],
    fighting: ["poison","flying","psychic","bug","fairy"],
    poison: ["poison","ground","rock","ghost"], ground: ["grass","bug"],
    flying: ["electric","rock","steel"], psychic: ["psychic","steel"],
    bug: ["fire","fighting","flying","ghost","steel","fairy"],
    rock: ["fighting","ground","steel"], ghost: ["dark"], dragon: [],
    dark: ["fighting","fairy","dark"], steel: ["fire","water","electric","steel"],
    fairy: ["fire","poison","steel"], normal: ["rock","steel"],
};

export function typeMultiplier(moveType, defTypes) {
    let mult = 1;
    for (const t of defTypes) {
        if ((SUPER_EFFECTIVE[moveType] || []).includes(t)) mult *= 2;
        if ((NOT_VERY[moveType] || []).includes(t)) mult *= 0.5;
    }
    return mult;
}

export function calcDamage(attacker, move, defender) {
    const atk = move.damageClass === "special" ? attacker.specialAttack : attacker.attack;
    const def = move.damageClass === "special" ? defender.specialDefense : defender.defense;
    const mult = typeMultiplier(move.type, defender.types);
    const base = (Math.floor(((2 * 100) / 5 + 2) * move.power * (atk / def)) / 50) + 2;
    return { damage: Math.max(1, Math.floor(base * mult)), mult };
}