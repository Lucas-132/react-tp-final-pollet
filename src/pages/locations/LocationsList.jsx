import { useState, useEffect } from "react";
import { getLocations } from "../../services/ghibliService";
import LocationCard from "../../components/LocationCard";

function LocationsList() {
    const [locations, setLocations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");

    useEffect(() => {
        async function fetchLocations() {
            try {
                const data = await getLocations();
                setLocations(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchLocations();
    }, []);

    const filteredLocations = locations.filter((location) =>
        location.name.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) return <p>Chargement des lieux...</p>;
    if (error) return <p>{error}</p>;

    return (
        <main>
            <h1>Les lieux</h1>
            <p>{locations.length} lieux disponibles</p>

            <label htmlFor="location-search">
                Rechercher un lieu :
            </label>

            <input
                id="location-search"
                type="text"
                placeholder="Ex. : forest"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {filteredLocations.length > 0 ? (
                <div className="locations-list">
                    {filteredLocations.map((location) => (
                        <LocationCard key={location.id} location={location} />
                    ))}
                </div>
            ) : (
                <p>Aucun lieu trouvé.</p>
            )}
        </main>
    );
}

export default LocationsList;