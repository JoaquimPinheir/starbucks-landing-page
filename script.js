/* Java Script diferente de JAVA 
Variaveis 
- as variáveis muito usadas em jogos pra salvar
console.log("mensagem")  - mostra mensagem no console do navegador

Função: um pedaço de código que só aparece quando você chama

Algoritmo = Receita de BOLO!
Passos simples como ensinar para uma criança

Lógica de programação

Document = HTML

querySelector = Seleciona um elemento do HTML
*/


function tradeImage(src, color, text) {
    const imagetext = document.querySelector(".imagetext p");
    const iceText = document.querySelector(".ice");
    const pd = document.querySelector(".pd");
    const circulo = document.querySelector(".circulov");
    const btv = document.querySelector(".btv");
    const rectangle = document.querySelector(".rectangle");
    const imagem = document.querySelector(".COPAO");
    const imagetextBox = document.querySelector(".imagetext");

    // Animation
    imagem.classList.add("animate");
    imagetextBox.classList.add("animate");

    setTimeout(() => {
        // Change image + title
        imagem.src = src;
        imagetext.textContent = text;

        // Change background colors
        circulo.style.backgroundColor = color;
        btv.style.backgroundColor = color;
        rectangle.style.backgroundColor = color;
        pd.style.backgroundColor = color;

        // Change .ice text below
        if (src === "IMG/img1.png") {
            iceText.textContent = "A creamy frappé made with rich matcha green tea, blended with milk and ice. Smooth, earthy, and refreshing.";
        } 
        else if (src === "IMG/img2.png") {
            iceText.textContent = "A vibrant frappé made with sweet berries, creamy milk, and ice. Smooth, fruity, and delightfully refreshing.";
        }
        else if (src === "IMG/img3.png") {
            iceText.textContent = "A bold frappé crafted with rich berry flavors, blended with milk and ice. Creamy, sweet, and irresistibly smooth.";
        }

        // Special width effect
        if (src === 'IMG/img2.png') {
            imagem.style.width = "400px";
        } else {
            imagem.style.width = "";
            imagem.style.height = "";
        }

        // Text slide effect
        if (src === 'IMG/img3.png') {
            imagetext.style.transform = "translateX(-20px)";
        } else {
            imagetext.style.transform = "translateX(0)";
        }

    }, 250);

    // Finish animation
    setTimeout(() => {
        imagem.classList.remove("animate");
        imagetextBox.classList.remove("animate");
    }, 500);
}




function openbox() {
    const box = document.querySelector("#caixainfo");
    box.style.display = "block";
}

function closebox() {
    const box = document.querySelector("#caixainfo");
    box.style.display = "none";
}


function openbo() {
    const box = document.querySelector("#caixai");
    if (box.style.display === "none") {
        box.style.display = "block";
    }

    else {
        box.style.display = "none";
    }
}




