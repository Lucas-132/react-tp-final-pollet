import { useState, useEffect } from "react";
import { getPeople } from "../../services/ghibliService";
import CharacterCard from "../../components/CharacterCard";

function CharactersList() {
    const [characters, setCharacters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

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

    if (loading) return <p>Chargement des personnages...</p>;
    if (error) return <p>{error}</p>;

    return (
        <main>
            <h1>Les personnages</h1>
            <p>{characters.length} personnages disponibles</p>

            <div className="characters-list">
                {characters.map((character) => (
                    <CharacterCard key={character.id} character={character} />
                ))}
            </div>
        </main>
    );
}

export default CharactersList;