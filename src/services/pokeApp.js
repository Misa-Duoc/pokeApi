const API_URL = "https://pokeapi.co/api/v2/pokemon?limit=150"

export const getPokemones = async () => {
    try {
        const response = await fetch(API_URL);// response tiene la lisa de mi js, con las mismas variables y atributo 
        const data = await response.json();

        const pokemonDetails = await Promise.all(          // asignar variables en tiempos de ejecucion y espero que esta al estar vacia se debe cargar 
            data.results.map(async (pokemon) => {
                const res = await fetch(pokemon.url)
                return await res.json()
            })
        )

        return pokemonDetails

    } catch (error) {
        console.log(error)
    }
}