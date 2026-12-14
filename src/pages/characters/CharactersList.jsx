import { useState, useEffect } from "react";
import { getPeople } from "../../services/ghibliService";
import CharacterCard from "../../components/CharacterCard";

function CharactersList() {
    const [characters, setCharacters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");

    useEffect(() => {
        async function fetchCharacters() {
            try {
                const data = await getPeople();
                setCharacters(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchCharacters();
    }, []);

    const filteredCharacters = characters.filter((character) =>
        character.name.toLowerCase().includes(search.toLowerCase()),
    );

    if (loading) return <p>Chargement des personnages...</p>;
    if (error) return <p>{error}</p>;

    return (
        <main>
            <h1>Les personnages</h1>
            <p>{characters.length} personnages disponibles</p>

            <label htmlFor="character-search">Rechercher un personnage :</label>

            <input
                id="character-search"
                type="text"
                placeholder="Ex. : Totoro"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {filteredCharacters.length > 0 ? (
                <div className="characters-list">
                    {filteredCharacters.map((character) => (
                        <CharacterCard key={character.id} character={character} />
                    ))}
                </div>
            ) : (
                <p>Aucun personnage trouvé.</p>
            )}
        </main>
    );
}

export default CharactersList;
