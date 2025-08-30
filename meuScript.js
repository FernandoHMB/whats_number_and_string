// ================= Jogo do Número =================
let numero;
let rnd = Math.floor(Math.random() * 100) + 1;
document.getElementById("prgf").innerHTML = "Adivinhe o número de (0 a 100)";

function testeChar(event){
    if (event.key === 'Enter' || event.keyCode === 13) {
        numero = document.getElementById('nbr').value.trim();
        let num = Number(numero);

        if(!isNaN(num) && numero !== ""){
            if(num === rnd){
                document.getElementById("prgf").innerHTML = "Acertou!";
                rnd = Math.floor(Math.random() * 100) + 1;
                console.log("Novo número sorteado:", rnd);

                setTimeout(() => {
                    document.getElementById("prgf").innerHTML = "Adivinhe o número de (0 a 100)";
                }, 2000);

            } else if(num > rnd){
                document.getElementById("prgf").innerHTML = "Número muito alto!";
            } else {
                document.getElementById("prgf").innerHTML = "Número muito baixo!";
            }
        } else {
            document.getElementById("prgf").innerHTML = "Apenas números!";
        }

        document.getElementById("nbr").value = "";
    }
}

// ================= Jogo da Letra =================
let letra;
let letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
let rnd2 = letras[Math.floor(Math.random() * letras.length)];
document.getElementById("prgf2").innerHTML = "Adivinhe a letra de A a Z";

function testeChar2(event){
    if (event.key === 'Enter' || event.keyCode === 13) {
        letra = document.getElementById('nbr2').value.trim().toUpperCase();

        if(letra !== "" && letras.includes(letra)){
            if(letra === rnd2){
                document.getElementById("prgf2").innerHTML = "Acertou!";
                rnd2 = letras[Math.floor(Math.random() * letras.length)];
                console.log("Nova letra sorteada:", rnd2);

                setTimeout(() => {
                    document.getElementById("prgf2").innerHTML = "Adivinhe a letra de A a Z";
                }, 2000);

            } else if(letra > rnd2){
                document.getElementById("prgf2").innerHTML = "A letra vem antes na ordem alfabética!";
            } else {
                document.getElementById("prgf2").innerHTML = "A letra vem depois na ordem alfabética!";
            }
        } else {
            document.getElementById("prgf2").innerHTML = "Digite apenas letras de A a Z!";
        }

        document.getElementById("nbr2").value = "";
    }
}
