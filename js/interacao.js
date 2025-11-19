function carregar(){
    var msg = window.document.getElementById('msg');
    var img = window.document.getElementById('imagem');
    var msg2 = window.document.getElementById('msg2');
    var data = new Date();
    var hora = data.getHours();
    var minuto = data.getMinutes();
    var cor_fundo = window.document.getElementById('cor_fundo')

    msg.innerHTML =`São ${hora}:${minuto} horas. `;
        

    if(hora >= 0 && hora < 12) {
        if(hora == 1){
            msg.innerHTML = `É ${hora}:${minuto} hora. `;
        }             
        msg2.innerHTML = 'Bom dia! ';
        img.src = 'imagens/manha_redondo.png'
        document.body.style.background= '#faffd7'
        if(hora == 6){
            msg2.innerHTML = 'Bom dia! Hora do café da manhã! ';
            img.src='imagens/cafe_manha.png'
        }else if(hora==8){
            msg2.innerHTML = 'Bom dia! Hora de ir a faculdade! ';
            img.src='imagens/faculdade.png'
        }

    }else if (hora >= 12 && hora <18) {
        //Boa tarde
        msg2.innerHTML = "Boa tarde!";
        img.src = 'imagens/tarde.png'
        document.body.style.background='#ffbb94'
        if(hora == 12){
            msg2.innerHTML = 'Bom tarde! Hora de almoçar! ';
            img.src= 'imagens/almoco.png'
        }else if(hora==14){
            msg2.innerHTML = 'Bom tarde! Hora de ir à academia! ';
            img.src='imagens/academia.png'
        }
    }else if (hora >=18 && hora <=23){
        //noite
        msg2.innerHTML = "Boa Noite!";
        img.src= 'imagens/noite.png'
        cor_fundo.style.backgroundColor = '#1d1b1aff'
        if(hora == 21){
            msg2.innerHTML = 'Bom noite! Hora do jantar! ';
            img.src = 'imagens/jantar.png'
        }else if(hora==23){
            msg2.innerHTML = 'Bom noite! Hora de ir dormir! ';
            img.src ='imagens/dormir.png'
        }
    }
    
}