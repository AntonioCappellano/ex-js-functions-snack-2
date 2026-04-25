// Crea una funzione che somma due numeri.
// Crea una funzione dichiarativa chiamata somma che accetta due numeri e restituisce la loro somma.

function somma(numb1, numb2) {
  return numb1 + numb2;
}
console.log(somma(2, 2));

// Poi, definisci la stessa funzione somma ma come funzione anonima assegnata a una variabile
// Quindi, riscrivi la funzione somma con la sintassi delle arrow functions.

const sum = (numb1, numb2) => numb1 + numb2;
console.log(sum(2, 5));
