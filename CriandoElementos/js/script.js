function criar(){
    const texto = document.createElement("div");
    texto.textContent = "Oi, Boa Noite!"

    texto.classList.add("estilo");

    document.body.appendChild(texto);
}

function cor(){
    const cor = document.body.classList.add("fundo");
}

function removeCor(){
    const cor = document.body.classList.remove("fundo");
}

function darkLight(){
    if(document.body.classList.contains ("dark")) {
        document.body.classList.replace("dark", "light");
    }
    else if(document.body.classList.contains ("light")) {
        document.body.classList.replace("light", "dark");
    }
    else{
        document.body.classList.add("dark")
    }
}

//Exercício 01
function azul(){
    const azul = document.createElement("div");
    azul.classList.add("azul");

    document.body.appendChild(azul);
}

function vermelho(){
    const vermelho = document.createElement("div");
    vermelho.classList.add("vermelho");

    document.body.appendChild(vermelho);
}

function coresFundo(){
    if(document.body.classList.contains ("azul")) {
        document.body.classList.replace("azul", "roxo");
    }
    else if(document.body.classList.contains ("roxo")) {
        document.body.classList.replace("roxo", "verde");
    }
    else if(document.body.classList.contains ("roxo")) {
        document.body.classList.replace("roxo", "verde");
    }
    else{
        document.body.classList.add("dark")
    }
}