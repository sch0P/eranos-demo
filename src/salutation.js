/** Le message d'accueil selon l'heure (0 à 23). */
export function salutation(heure) {
  return heure >= 5 && heure < 18 ? 'Bonjour' : 'Bonsoir';
}
