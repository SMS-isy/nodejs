// 1. Definizione della funzione arrow hoFinito
const hoFinito = () => {
    console.log("lavoro completato!");
};

// 2. Definizione della funzione arrow nonRiesco
const nonRiesco = () => {
    console.log("Non sono capace!");
};

// 3. Definizione della funzione pippo che accetta una callback
const pippo = (callback) => {
    for (let i = 1; i <= 10; i++) {
        console.log(i);
    }
    callback(); // Esegue la funzione di callback passata come parametro
};

// 4. Invocazione di pippo passando le due callback
console.log("--- Primo test (hoFinito) ---");
pippo(hoFinito);

console.log("\n--- Secondo test (nonRiesco) ---");
pippo(nonRiesco);
