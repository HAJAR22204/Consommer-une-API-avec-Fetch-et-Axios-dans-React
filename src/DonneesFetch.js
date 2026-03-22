import { useState, useEffect } from 'react';

function DonneesFetch() {
  const [publications, setPublications] = useState([]);
  const [enChargement, setEnChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((reponse) => {
        if (!reponse.ok) {
          throw new Error('Erreur lors de la connexion au serveur');
        }
        return reponse.json();
      })
      .then((data) => setPublications(data))
      .catch((err) => setErreur(err.message))
      .finally(() => setEnChargement(false));
  }, []);

  if (enChargement) return <p>Recuperation des donnees en cours...</p>;
  if (erreur) return <p>Une erreur est survenue : {erreur}</p>;

  return (
    <div>
      <h2>Publications chargees avec fetch()</h2>
      <ul>
        {publications.slice(0, 8).map((publication) => (
          <li key={publication.id}>{publication.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default DonneesFetch;