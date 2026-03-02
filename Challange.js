const url = "https://pokeapi.co/api/v2/pokemon?limit=10";

(async () => {
    try {
        const response = await fetch(url)
        const result = await response.json()

        const hasil = result.results

        let promises = []

        for(let i = 0; i < hasil.length; i++){
            promises.push(
                fetch(hasil[i].url).then(res => res.json())
            )
        }

        const detailPokemon = await Promise.all(promises)

        const final = []

        for(let i = 0; i < hasil.length; i++){

            let abilities = []

            for(let j = 0; j < detailPokemon[i].abilities.length; j++){
                abilities.push(
                    detailPokemon[i].abilities[j].ability.name
                )
            }

            final.push({
                name : hasil[i].name,
                abilities : abilities
            })
        }

        console.log(final)

    } catch(err){
        console.log(err)
    }
})();
