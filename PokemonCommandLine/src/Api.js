const BASE = "https://pokeapi.co/api/v2/pokemon";

export async function fetchPokemon(id) {
    const res = await fetch(`${BASE}/${id}/`);
    if (!res.ok) throw new Error(`No Pokemon found for: ${id}`);
    return res.json();
}

export async function fetchMove(url) {
    const res = await fetch(url);
    return res.json();
}

export async function fetchFourMoves(mon) {

    const urls = [...mon.moves]
        .sort(() => Math.random() - 0.5)
        .map((m) => m.move.url);

    const powered = [];
    const BATCH = 10;

    for (let i = 0; i < urls.length && powered.length < 4; i += BATCH) {
        const t = Date.now();
        const batch = await Promise.all(urls.slice(i, i + BATCH).map(fetchMove));
        console.log(
            `  [debug] batch ${Math.floor(i / BATCH) + 1}: ${batch.length} moves fetched in ${Date.now() - t}ms — damaging found so far: ${powered.length}`
        );
        powered.push(...batch.filter((m) => m.power && m.power > 0));
    }

    if (powered.length < 4) throw new Error("Not enough damaging moves");

    return powered.slice(0, 4).map((m) => ({
        name: m.name,
        power: m.power,
        type: m.type.name,
        damageClass: m.damage_class.name,
        accuracy: m.accuracy ?? 100,
    }));
}