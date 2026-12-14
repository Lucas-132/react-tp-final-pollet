function CharacterCard({ character }) {
    return (
        <article className="character-card">
            <h2>{character.name}</h2>
            <p>Genre : {character.gender || "Non renseigné"}</p>
            <p>Âge : {character.age || "Non renseigné"}</p>
            <p>Couleur des yeux : {character.eye_color || "Non renseignée"}</p>
            <p>Couleur des cheveux : {character.hair_color || "Non renseignée"}</p>
        </article>
    );
}

export default CharacterCard;