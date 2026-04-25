// Creare una funzione che esegue una sequenza di operazioni con ritardi
// Scrivi una funzione sequenzaOperazioni che accetta un array di operazioni (funzioni) e un tempo di intervallo.

// Ogni operazione deve essere eseguita in sequenza con un ritardo uguale al tempo di intervallo.

const sequenzaOperazioni = (operazioni, intervallo) => {
  operazioni.forEach((operazione, index) => {
    setTimeout(() => {
      operazione();
    }, intervallo * index);
  });
};

sequenzaOperazioni(
  [
    () => console.log("Operazione 1"),
    () => console.log("Operazione 2"),
    () => console.log("Operazione 3"),
  ],
  2000,
);
