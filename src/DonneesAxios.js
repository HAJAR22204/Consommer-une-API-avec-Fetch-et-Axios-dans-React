import { useState, useEffect } from 'react';
import axios from 'axios';

function DonneesAxios() {
  const [membres, setMembres] = useState([]);
  const [enChargement, setEnChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/users')
      .then((reponse) => setMembres(reponse.data))
      .catch((err) => setErreur(err.message))
      .finally(() => setEnChargement(false));
  }, []);

  if (enChargement) return <p>Recuperation des membres en cours...</p>;
  if (erreur) return <p>Une erreur est survenue : {erreur}</p>;

  return (
    <div>
      <h2>Membres charges avec axios</h2>
      <ul>
        {membres.map((membre) => (
          <li key={membre.id}>
            {membre.name} — {membre.email} — {membre.address.city}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DonneesAxios;