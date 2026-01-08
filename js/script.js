//DOM

const texto = document.querySelector("#texto")
const botao = document.querySelector("#botao")
const qrcode = document.querySelector("#qrcode")
const horas = document.querySelector('#horas')
const minutos = document.querySelector('#minutos')
const segundos = document.querySelector('#segundos')

//EVENTO

botao.addEventListener('click', gerador)
texto.addEventListener('keydown',(event)=>{
    if(event.key=='Enter'){
        gerador()
    }
})

setInterval(relogio,1000)

//FUNÇÃO

function gerador(){
    textao = texto.value

    if(textao){

        qrcode.innerHTML = ''

        code = new QRCode(qrcode, {
            text:textao,
            width:400,
            height:400,
            colorDark: 'transparent',
            colorLight: 'black'
        })

    }else{
        alert('Seu nigga senzaleiro burro, digite alguma coisa')
    }
}

function relogio(){

    hoje = new Date()
    
    hr = hoje.getHours()
    min = hoje.getMinutes()
    seg = hoje.getSeconds()

    if(hr<10){
        hr = '0' +hr
    }

        if(min<10){
        min = '0' +min
    }

        if(seg<10){
        seg = '0' +seg
    }


    horas.textContent = hr
    minutos.textContent = min
    segundos.textContent = seg
}