// Crea un contatore automatico con setInterval
// Definisci una funzione creaContatoreAutomatico che accetta un intervallo di tempo e restituisce una funzione che avvia un setInterval, incrementando un contatore e stampandolo

const creaContatoreAutomatico = (intervallo) => {
  return () => {
    let contatore = 0;
    setInterval(() => {
      contatore++;
      console.log(contatore);
    }, intervallo);
  };
};

const contatoreOgniSecondo = creaContatoreAutomatico(1000);
contatore();
