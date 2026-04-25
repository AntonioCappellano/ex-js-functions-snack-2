// Crea una funzione eseguiOperazione
// Definisci una funzione eseguiOperazione che accetta tre parametri: due numeri e una funzione operatore (callback). La funzione deve eseguire l'operazione fornita sui due numeri.

const somma = (numb1, numb2) => numb1 + numb2;
const moltiplica = (numb1, numb2) => numb1 * numb2;
const dividi = (numb1, numb2) => numb1 / numb2;

const eseguiOperazione = (numb1, numb2, operatore) => operatore(numb1, numb2);

console.log(eseguiOperazione(27, 35, somma));
console.log(eseguiOperazione(55, 244, moltiplica));
console.log(eseguiOperazione(244, 17, dividi));
