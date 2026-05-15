/*const PokemonCard = ({pokemon}) => {

    return(
        <div className="bg-white rounded-x1 shadow">

            <img
                src={pokemon.sprites.front_default}
                alt={pokemon.name}
                className="w-24 h-24"
            />
            <h2>{pokemon.name}</h2>
            <p>{pokemon.base_experience}</p>
        </div>
    )

}

export default PokemonCard;
*/

const PokemonCard = ({ pokemon }) => {

    return (
        <div className="bg-white rounded-x1 shadow-md p-4 text-center
        hover:scale-105 transition">
            <center>
                
                <img
                    src={pokemon.sprites.front_default}
                    alt={pokemon.name}
                    className="w-24 h-24 mx-auto"
                />
                <h2 className="text-x1 font-bold capitalize mt-2
                 text-gray-950">{pokemon.name}</h2>
                <p className="text-gray-500">{pokemon.base_experience}</p>
            </center>
        </div>
    )

}

export default PokemonCard;


