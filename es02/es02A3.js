// 1. Creazione dell'array con le due funzioni anonime
const funzioni = [
    function() {
        console.log("lavoro completato!");
    },
    function() {
        console.log("Non sono capace!");
    }
];

// 2. Ciclo for per eseguire le funzioni presenti nell'array
for (let i = 0; i < funzioni.length; i++) {
    funzioni[i](); // Esegue la funzione all'indice i
}
