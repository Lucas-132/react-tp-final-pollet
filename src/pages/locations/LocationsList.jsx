import { useState, useEffect } from "react";
import { getLocations } from "../../services/ghibliService";
import LocationCard from "../../components/LocationCard";

function LocationsList() {
    const [locations, setLocations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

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

    if (loading) return <p>Chargement des lieux...</p>;
    if (error) return <p>{error}</p>;

    return (
        <main>
            <h1>Les lieux</h1>
            <p>{locations.length} lieux disponibles</p>

            <div className="locations-list">
                {locations.map((location) => (
                    <LocationCard key={location.id} location={location} />
                ))}
            </div>
        </main>
    );
}

export default LocationsList;