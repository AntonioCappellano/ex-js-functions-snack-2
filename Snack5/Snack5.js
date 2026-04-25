// Crea una funzione stampaOgniSecondo con setInterval.
// Definisci una funzione che accetta un messaggio e lo stampa ogni secondo.

// Nota: Questa funzione creerà un loop infinito. Interrompilo manualmente o usa clearInterval() in un altro script.

const stampaOgniSecondo = (messaggio) => setInterval(() => console.log(`stampo ogni secondo ${messaggio}`), 1000);


stampaOgniSecondo("Ciao!")