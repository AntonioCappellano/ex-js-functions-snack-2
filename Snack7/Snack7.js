// Crea una funzione che ferma un timer dopo un certo tempo
// Scrivi una funzione eseguiEferma che accetta un messaggio, un tempo di avvio e un tempo di stop. Il messaggio deve essere stampato a intervalli regolari, ma si deve fermare dopo il tempo di stop.

const eseguiEferma = (messaggio, avvio, stop) => {
  return () => {
    const timerId = setInterval(() => {
      console.log(`stampo il ${messaggio}`);
    }, avvio);
    setTimeout(() => {
      clearInterval(timerId);
      console.log(`fermo il ${messaggio}`);
    }, stop);
  };
};

const timer = eseguiEferma("ciao", 1000, 5000);
timer();
