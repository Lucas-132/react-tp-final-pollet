function LocationCard({ location }) {
    return (
        <article className="location-card">
            <h2>{location.name}</h2>
            <p>Climat : {location.climate || "Non renseigné"}</p>
            <p>Terrain : {location.terrain || "Non renseigné"}</p>
            <p>
                Surface d'eau : {location.surface_water || "Non renseignée"}
            </p>
        </article>
    );
}

export default LocationCard;