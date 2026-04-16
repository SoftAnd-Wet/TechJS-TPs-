const url = "https://pokeapi.co/api/v2/pokemon"
async function fetchMons(){
    const res = await fetch("https://pokeapi.co/api/v2/pokemon")
    const data = await res.json()
    return data

}
async function fetchFirstPokemon(data){
    const firstKey = data.results[0].name
    console.log(firstKey)
    const res2 = await fetch(`https://pokeapi.co/api/v2/pokemon/${firstKey}/`)
    const data2 = await res2.json()
    //console.log(Object.keys(data2).length)
    //console.log(Object(data2.moves[0].move.url))
    //await fetchMove(data2.moves)
    console.log(data2.moves.length)
    //console.log(JSON.stringify(data2.moves[0].move.url,null,2))
    return data2
}
async function fetchStarters(){
    const randomnumber1 = Math.floor(Math.random()*1350)
    const randomnumber2 = Math.floor(Math.random()*1350)
    const randomnumber3 = Math.floor(Math.random()*1350)
    const [mon1,mon2,mon3] = await Promise.all([
        fetch(`${url}/${randomnumber1}/`).then(res => res.json()),
        fetch(`${url}/${randomnumber2}/`).then(res => res.json()),
        fetch(`${url}/${randomnumber3}/`).then(res => res.json())]
    )
    console.log(JSON.stringify(mon1,null,2))

}
function calculateStat(Level,Base){
    const Iv = Math.floor(Math.random()*31)
    return Math.floor(0.01*(2*Base+(Iv))*Level+10)
}
function formatMon(mon){
    const formatedMon = {
        name: mon.name,
        type:mon.types,
        hp: calculateStat(5,mon.stats[0].base_stat),
        attack: calculateStat(5,mon.stats[1].base_stat),
        defense: calculateStat(5,mon.stats[2].base_stat),
        specialAttack: calculateStat(5,mon.stats[3].base_stat),
        specialDefense: calculateStat(5,mon.stats[4].base_stat),
        speed: calculateStat(5,mon.stats[5].base_stat)
    }
    return formatedMon
    }
async function fetchFourUniques(mon) {
    const allMoves = await Promise.all(
        mon.moves.map(move => fetchMove(move.move.url))
    )
    const poweredMoves = allMoves.filter(move => move.power > 0);
    const indexes = new Set();
    while (indexes.size < 4) {
        indexes.add(Math.floor(Math.random() * poweredMoves.length)); // no +1, arrays are 0 indexed
    }
    const results = await Promise.all(
        [...indexes].map(id => poweredMoves[id])
    );
    return results;
}

async function fetchMove(url){
    const res = await fetch(url)
    const data = await res.json()
    return data;

}



const data = await fetchMons();
const mon = await fetchFirstPokemon(data);
//fetchStarters()
const moves = await fetchFourUniques(mon);
console.log(Object.keys(moves[0]));
