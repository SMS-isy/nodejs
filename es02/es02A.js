// 1. Definizione delle 4 funzioni arrow per le operazioni tra 10 e 2
const somma = () => 10 + 2;
const moltiplicazione = () => 10 * 2;
const divisione = () => 10 / 2;
const sottrazione = () => 10 - 2;

// 2. Assegnazione delle 4 funzioni agli elementi di un array
const operazioni = [somma, moltiplicazione, divisione, sottrazione];

// 3. Esecuzione delle funzioni presenti nell'array tramite ciclo for
for (let i = 0; i < operazioni.length; i++) {
  const risultato = operazioni[i](); // Invocazione della funzione all'indice i
  console.log('Risultato operazione ' + ( i + 1) + ': ' + risultato);
}
