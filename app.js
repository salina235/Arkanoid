//Identificar las necesarias para arknoid
// Classes: Bloque, pelota, jugador/pala, juego

//Bloque:rect
//Attributos:
//ancho
//alto
//x
//y
//color
//visible(true/false)
//vidas

//mostrar()->condiciones con visible
//soltarObjecto()

//Pelota
//Atributos:

//radio
//x
//y
//color
//vx
//vy

//metodos

//rebote()
//mover()
//mostrar()
//perder()


//pala/jugador
//Atributos
//ancho
//alto
//x
//y
//velocidad

//metodos
//mover()
//mostrar()

//Juego
//Atributos:

//Juagador
//Bloques
//Pelota
//estado(true/false)
//puntuacion
//vidas
//TextoPuntuacion


//Metodos:
//EmpezarJuego()->empezar de 0
//PerderVida()->reinciar pala/bola
//GanarMapa()
//MostrarElemJuego()
// Classes: Bloque, pelota, jugador/pala, juego

//Bloque:rect
//Attributos:
//ancho
//alto
//x
//y
//color
//visible(true/false)
//vidas

//mostrar()->condiciones con visible
//soltarObjecto()
class Bloque {
    constructor(x,y,h,w,color){
        this.x = x;
        this.y = y;
        this.h = h;
        this.w = w;
        this.color = white;
        this.visible = true;  
    }
    mostrar(){
        if(this.visible){
            fill(this.color);
            rect(this.x,this.y,this.w,this.h);

        }
    }
    perdirVida(){
        this.vida -=1
        if(this.vida <= 0){
            this.visible = false;
        }
    }
    actualizarColor(){
        if(this.vida == 2){
            switch(this.color){
                case red:
                    this.color = orange;
                    break;
                case orange:
                    this.color = yellow;
                    break;
                case yellow:
                    this.color = green;
                    break;  
                case green:
                    this.color = blue;
                    break;
                case blue:
                    this.color = purple;
                    break;
                case purple:
                    this.color = white;
                    break;
            }
        }

    }

}
class Pelota {
    constructor(x,y,r,color){
        this.x = x;
        this.y = y;
        this.r = r;
        this.color = color;
        this.vx = 5;
        this.vy = -5;
    }
    mostrar(){
        fill(this.color);
        circle(this.x,this.y,this.r*2);
    }
    mover(){
        this.x += this.vx;
        this.y += this.vy;
    }
    rebotePala(jugador){
        let contactoConX=this.x > jugador.x && this.x < jugador.x + jugador.w;
        let contactoConY=this.y + this.r > jugador.y && this.y - this.r < jugador.y + jugador.h;
        if(colision && this.vy > 0){

            let centro=jugador.x + jugador.w/2;
            let distancia=(this.x - centro)/(jugador.w/2)
    
            this.vx = distancia * 6
            this.vy *= -1;
        }
    }
    reboteBloque(bloque){
        let contactoConX=this.x > bloque.x && this.x < bloque.x + bloque.w;
        let contactoConY=this.y + this.r > bloque.y && this.y - this.r < bloque.y + bloque.h;
        if(contactoConX && contactoConY){
            let centro=bloque.x + bloque.w/2;
            let distancia=(this.x - centro)/(bloque.w/2)
            this.vx = distancia * 6
            this.vy *= -1;
        }
    }
}
class Pala {
    constructor(x,y,w,h,color){
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
        this.color = color;
        this.velocidad = 7;
    }
    mostrar(){
        fill(this.color);
        rect(this.x,this.y,this.w,this.h);
    }
    mover(direccion){
        if(direccion == 'izquierda' && this.x > 0){
            this.x -= this.velocidad;
        }else if(direccion == 'derecha' && this.x + this.w < width){
            this.x += this.velocidad;
        }

    }

}
class Juego {
    constructor(){
        this.jugador = new Pala(width/2 - 50, height - 30, 100, 20, blue);
        this.pelota = new Pelota(width/2, height - 50, 10, red);
        this.bloques = [];
        this.estado = true;
       
        this.vidas = 3;
    }
    empezarJuego(){
        this.puntuacion = 0;
        this.vidas = 3;
        this.estado = true;
        this.bloques = [];
        for(let i = 0; i < 5; i++){
            for(let j = 0; j < 10; j++){
                let bloque = new Bloque(50 + j*60, 50 + i*30, 20, 50, red);
                bloque.vida = 2;
                this.bloques.push(bloque);
            }
        }
    }
    perderVida(){
        this.vidas -= 1;
        if(this.vidas <= 0){
            this.estado = false;
        }
        this.pelota.x = width/2;
        this.pelota.y = height - 50;
        this.pelota.vx = 5;
        this.pelota.vy = -5;
    }
}
class Juegador {
    constructor(){
        this.puntuacion = 0
    }   
}


