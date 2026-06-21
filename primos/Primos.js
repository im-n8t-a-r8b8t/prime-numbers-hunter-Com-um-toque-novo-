const fs = require('fs');
const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});
const pergunta = (texto) => new Promise((resolve) => readline.question(texto, resolve));
function ehPrimoBig(n, k = 40) { 
    if (n <= 1n) return false;
    if (n <= 3n) return true;
    if (n % 2n === 0n || n % 3n === 0n) return false;

    let d = n - 1n;
    let s = 0n;
    while (d % 2n === 0n) {
        d /= 2n;
        s += 1n;
    }
    function modPow(base, expoente, modulo) {
        let resultado = 1n;
        base = base % modulo;
        while (expoente > 0n) {
            if (expoente % 2n === 1n) resultado = (resultado * base) % modulo;
            expoente /= 2n;
            base = (base * base) % modulo;
        }
        return resultado;
    }
    for (let i = 0; i < k; i++) {
        let a = 2n + (BigInt(Math.floor(Math.random() * 1000000)) % (n - 4n));
        let x = modPow(a, d, n);

        if (x === 1n || x === n - 1n) continue;

        let composto = true;
        for (let r = 1n; r < s; r++) {
            x = modPow(x, 2n, n);
            if (x === n - 1n) {
                composto = false;
                break;
            }
        }
        if (composto) return false; 
    }
    return true; 
}
function rastreadorPrimos(x) {
    let candidatoPositivo = (3n * x + 1n) / 2n;
    let candidatoNegativo = (3n * x - 1n) / 2n;
    let Bm = (candidatoPositivo % 2n !== 0n) ? candidatoPositivo : candidatoNegativo;
    console.log(`[Testando Bm]   -> ${Bm.toString()}`);
    if (ehPrimoBig(Bm)) return Bm;
    console.log(`[Testando Bm-2] -> ${(Bm - 2n).toString()}`);
    if (ehPrimoBig(Bm - 2n)) return Bm - 2n;
    console.log(`[Testando Bm+2] -> ${(Bm + 2n).toString()}`);
    if (ehPrimoBig(Bm + 2n)) return Bm + 2n;
    let y = 1n;
    while (true) {
        let olharTras = Bm - (6n * y);
        let olharFrente = Bm + (6n * y);
        console.log(`[Onda -${6n * y}]    -> ${olharTras.toString()}`);
        if (ehPrimoBig(olharTras)) return olharTras;
        console.log(`[Onda +${6n * y}]    -> ${olharFrente.toString()}`);
        if (ehPrimoBig(olharFrente)) return olharFrente;
        y += 1n;
    }
}
async function iniciar() {
    let entradaU = await pergunta("Qual o número ímpar deseja iniciar?\n");
    let entradaC = await pergunta("Qual o range que você deseja?\n");
    let entradaD = await pergunta("Tamanho do salto (deve ser par)\n");

    let u = BigInt(entradaU.replace(/\./g, ''));
    let c = Number(entradaC);
    let d = BigInt(entradaD.replace(/\./g, ''));
    let b = 0;
    if (u % 2n === 0n) u += 1n;
    fs.writeFileSync('primos_gerados.txt', '--- LISTA DE NÚMEROS PRIMOS GERADOS ---\n');
    console.log("\n--- Processando... Mostrando tentativas abaixo ---");
    while (b !== c) {
        console.log(`\n=== CAÇANDO PRIMO DA RODADA ${b + 1} ===`);
        let primoEncontrado = rastreadorPrimos(u);
        fs.appendFileSync('primos_generados.txt', `${primoEncontrado.toString()}\n`);
        console.log(`Primo encontrado e salvo no TXT.`);
        u += d;
        b += 1;
    }
    console.log("\nConcluído! Todos os primos finais foram gravados no arquivo 'primos_gerados.txt'.");
    readline.close();
}

iniciar();
