
addEventListener("keypress", function(e){
    switch(e.key){
        case '0':
            adicionar(0)
            break
        case '1':
            adicionar(1)
            break
        case '2':
            adicionar(2)
            break
        case '3':
            adicionar(3)
            break
        case '4':
            adicionar(4)
            break
        case '5':
            adicionar(5)
            break
        case '6':
            adicionar(6)
            break
        case '7':
            adicionar(7)
            break
        case '8':
            adicionar(8)
            break
        case '9':
            adicionar(9)
            break
        case '.':
            adicionar('.')
            break
        case '+':
            adicionar("+")
            break
        case '-':
            adicionar('-')
            break
        case 'X':
            adicionar('*');
            break
        case '/':
            adicionar("/")
            break
        case '=':
            calcular()
            break
        case 'o':
            limpar()
            break
        case '<':
            voltar()
            break
    }
    })

function adicionar(valor){
    var visor = document.getElementById("visor")
    visor.innerHTML += valor
}

function limpar(){
    let visor = document.getElementById("visor")
    visor.innerHTML = ""
}

function voltar(){
    let visor = document.getElementById('visor')
    let conteudo = visor.innerHTML 
    visor.innerHTML = conteudo.substring(0, conteudo.length -1)
}

function calcular(){
    let visor = document.getElementById('visor');
    try{
        let resultado = Function('"use strict"; return ('+visor.innerText+')')()
        visor.innerText = resultado;
    }catch (err){
        visor.innerText = "Erro"
}
}