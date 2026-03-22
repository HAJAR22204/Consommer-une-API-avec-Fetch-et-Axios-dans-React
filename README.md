# TP 8 : Consommer une API avec Fetch et Axios dans React

## Description

Ce TP met en pratique la consommation de donnees depuis une API
externe dans React. Il compare deux approches : l'utilisation de
fetch() qui est integre nativement au navigateur, et axios qui est
une librairie externe simplifiant les requetes HTTP. Les deux
approches gèrent le chargement, les erreurs et l'affichage des
donnees.

---

## Technologies utilisees

- React (via Create React App)
- JavaScript ES6
- JSX
- Hook useState
- Hook useEffect
- fetch() natif
- Axios
- API jsonplaceholder

---

## Structure du projet
```
src/
├── App.js
├── DonneesFetch.js
├── DonneesAxios.js
└── index.js
```
---

## Composants realises

### DonneesFetch
Composant qui utilise fetch() pour recuperer une liste de
publications depuis l'API jsonplaceholder. Il gere trois etats :
enChargement pour afficher un message pendant la requete,
erreur pour afficher un message si la requete echoue, et
publications pour stocker et afficher les donnees recues.
Affiche les 8 premiers titres de la liste.

### DonneesAxios
Composant qui utilise axios pour recuperer une liste de membres
depuis l'API jsonplaceholder. Il gere les memes trois etats que
DonneesFetch. Affiche le nom, l'email et la ville de chaque
membre.

---

## Methodes utilisees

**fetch() :** fonction native du navigateur pour effectuer des
requetes HTTP. La reponse doit etre convertie en JSON avec
.json(). Une verification de response.ok est necessaire pour
detecter les erreurs reseau. Les etapes de traitement sont
enchainees avec .then(), .catch() et .finally().

**axios :** librairie externe qui simplifie les requetes HTTP.
La reponse est directement disponible dans response.data sans
conversion manuelle. La syntaxe est plus concise que fetch().

**useEffect avec tableau vide :** le tableau de dependances vide
[] signifie que l'effet ne s'execute qu'une seule fois au montage
du composant, ce qui est ideal pour charger des donnees initiales.

**Gestion des etats de chargement :** trois etats sont utilises
pour couvrir tous les cas possibles : enChargement affiche un
message pendant la requete, erreur affiche un message en cas
d'echec, et les donnees s'affichent une fois la requete reussie.

---

## Differences entre fetch() et axios

fetch() est integre au navigateur et ne necessite pas
d'installation. Il faut convertir la reponse en JSON manuellement
et verifier response.ok pour les erreurs.

axios est une librairie a installer avec npm. La reponse est
directement disponible dans response.data et les erreurs HTTP
sont detectees automatiquement.

---

## Resultats obtenus

![alt text](image.png)

- 8 titres de publications s'affichent dans le premier bloc
- Les membres avec leur nom, email et ville s'affichent
- Les messages de chargement apparaissent avant les donnees
- Les deux requetes fonctionnent correctement

---
