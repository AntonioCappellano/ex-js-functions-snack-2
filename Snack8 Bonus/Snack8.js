// Crea una funzione che simula un conto alla rovescia
// Scrivi una funzione contoAllaRovescia che accetta un numero n e stampa il conto alla rovescia da n a 0, con un intervallo di 1 secondo tra ogni numero.
// Quando arriva a 0, stampa "Tempo scaduto!" e interrompe il timer.

const contoAllaRovescia = (n) => {
  let less = n;
  return () => {
    const timer = setInterval(() => {
      console.log(less--);
      if (less < 0) {
        console.log("tempo scaduto");
        clearInterval(timer);
      }
    }, 1000);
  };
};

const count = contoAllaRovescia(5);
count()
