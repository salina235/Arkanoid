// Identificar las necesarias para arknoid
// Classes: Bloque, pelota, jugador/pala, juego

// Bloque:rect
// Attributos:

// ancho
// alto
// x
// y
// color
// visible(true/false)
// vidas

// mostrar()->condiciones con visible
// soltarObjecto()

// Pelota
// Atributos:

// radio
// x
// y
// color
// vx
// vy

// metodos

// rebote()
// mover()
// mostrar()
// perder()

// pala/jugador
// Atributos
// ancho
// alto
// x
// y
// velocidad

// metodos
// mover()
// mostrar()

// Juego
// Atributos:

// Juagador
// Bloques
// Pelota
// estado(true/false)
// puntuacion
// vidas
// TextoPuntuacion

// Metodos:
// EmpezarJuego()->empezar de 0
// PerderVida()->reinciar pala/bola
// GanarMapa()
// MostrarElemJuego()





class Bloque {
    constructor(x, y, w, h) {
        this.x = x
        this.y = y
        this.w = w
        this.h = h
        this.color = "white"
        this.visible = true
       
    }
    
    mostrar() {
        if (!this.visible) return
        fill(this.color)
        rect(this.x, this.y, this.w, this.h)
    }
}

class PowerUp {
    constructor(x, y) {
        this.x = x
        this.y = y
        this.w = 15
        this.h = 15
        this.color = "gold"
        this.activo = true
    }
    
    mostrar() {
        if (!this.activo) return
        fill(this.color)
        rect(this.x, this.y, this.w, this.h)
        fill("white")
        textSize(10)
        text("", this.x + 2, this.y + 12)
    }
    
    mover() {
        this.y += 2
    }
}

class Pelota {
    constructor(x, y, r) {
        this.x = x
        this.y = y
        this.r = r
        this.vx = 0
        this.vy = 2
        this.color = "green"
        this.visible = true
        this.activeMovimiento = false
        this.tiempoReinicio = 0
       
    }
    
    mostrar() {
        if (!this.visible) return
        fill(this.color)
        circle(this.x, this.y, this.r)
    }
    
    mover() {
        this.y += this.vy
        this.x += this.vx
        this.rebotar()
        if (millis() - this.tiempoReinicio > 1000 && !this.activeMovimiento) {
            this.vx = random(-1, 1) * 5
            this.vy = 5
            this.activeMovimiento = true
        }
    }
    
    reiniciar() {
        this.x = 500
        this.y = 300
        this.vx = 0
        this.vy = 0
        this.activeMovimiento = false
        this.tiempoReinicio = millis()
    }
    
    rebotar() {
        if (this.x - this.r / 2 < 0 || this.x + this.r / 2 > width) {
            this.vx *= -1
        } else if (this.y - this.r / 2 <= 0) {
            this.vy *= -1
        }
    }
    
    rebotarPala(jugador) {
        let enX = (this.x + this.r / 2 >= jugador.x && this.x - this.r / 2 <= jugador.x + jugador.w)
        let enY = (this.y + this.r / 2 >= jugador.y && this.y - this.r / 2 <= jugador.y + jugador.h)
        if (enX && enY && this.vy > 0) {
            this.vy *= -1
        }
    }
    
    hitBloque(bloque) {
        if (!bloque.visible) return false
        let closestX = constrain(this.x, bloque.x, bloque.x + bloque.w)
        let closestY = constrain(this.y, bloque.y, bloque.y + bloque.h)
        let distance = dist(this.x, this.y, closestX, closestY)
        return distance < this.r / 2
    }
}

class Jugador {
    constructor(x, y, w, h) {
        this.x = x
        this.y = y
        this.w = w
        this.h = h
        this.velocidad = 7
        this.color = "black"
    }
    
    moverPlata() {
        this.x = constrain(mouseX - this.w / 2, 0, width - this.w)
    }
    
    mostrarPala() {
        fill(this.color)
        rect(this.x, this.y, this.w, this.h)
    }
}

class Juego {
    constructor() {
        this.jugador = new Jugador(500, 500, 150, 10)
        this.pelota = new Pelota(500, 300, 10)
        this.bloques = []
        this.powerUps = []  // Array for power-ups
        
        let filas = 5
        let columnas = 10
        let anchoBloque = 70
        let altoBloque = 18
        let inicioX = 30
        let inicioY = 80
        let espacio = 8
       
        
        let coloresFilas = ["red", "orange", "yellow", "green", "blue"]
        
        for (let fila = 0; fila < filas; fila++) {
            for (let col = 0; col < columnas; col++) {
                let x = inicioX + col * (anchoBloque + espacio)
                let y = inicioY + fila * (altoBloque + espacio)
                let bloque = new Bloque(x, y, anchoBloque, altoBloque)
                bloque.color = coloresFilas[fila]
                this.bloques.push(bloque)
            }
        }
        
        this.estado = true
        this.puntuacion = 0
        this.vidas = 3
    }
    
    perderVida() {
        
        if (this.vidas > 0 && this.estado) {
            this.vidas--
            this.pelota.reiniciar()
        }
        
       
        if (this.vidas <= 0) {
            this.estado = false
        }
    }
    
    ganarMapa() {
        if (this.bloques.every(bloque => !bloque.visible)) {
            this.estado = false
        }
    }
    
    mostrarElemJuego() {
        background(63, 197, 212)
        
        if (this.estado) {
          
            fill("black")
            textSize(20)
            text("Puntuación: " + this.puntuacion, 20, 30)
            
            text("Vidas: " + this.vidas, 900, 30)
            
            this.pelota.mover()
            this.pelota.mostrar()
            
            this.bloques.forEach(bloque => {
                if (bloque.visible) {
                    bloque.mostrar()
                    if (this.pelota.hitBloque(bloque)) {
                        bloque.visible = false
                        this.puntuacion += 10
                        this.pelota.vy *= -1
                        
                        if (random() < 0.2) {
                            this.powerUps.push(new PowerUp(bloque.x + bloque.w/2, bloque.y))
                        }
                    }
                }
            })
            
         
            this.powerUps.forEach((power, index) => {
                power.mover()
                power.mostrar()
              
                if (power.y > height) {
                    this.powerUps.splice(index, 1)
                }
            })
            
            this.pelota.rebotarPala(this.jugador)
            this.jugador.mostrarPala()
            this.jugador.moverPlata()
            this.ganarMapa()
            
            if (this.pelota.y + this.pelota.r / 2 > height) {
                this.perderVida()
            }
        } else {
          
            fill("black")
            textSize(40)
            text("GAME OVER", 350, 300)
            textSize(20)
            text("Puntuación final: " + this.puntuacion, 380, 350)
           
            textSize(15)
            text("Presiona Enter para reiniciar", 400, 400)
        }
    }
   
    reiniciarJuego() {
        this.vidas = 3
        this.puntuacion = 0
        this.estado = true
        this.pelota.reiniciar()
        this.powerUps = [] 
        
        this.bloques.forEach(bloque => {
            bloque.visible = true
        })
    }
}

// let sound;
// function preload() {
//     soundFormats("wav");
//     mySound = loadSound("healsound.wav");
// }

let juego = new Juego()


function setup() {
    createCanvas(1000, 600)
    
}

function draw() {
    juego.mostrarElemJuego()
}

function keyPressed() {
    if (key === 'Enter' || key === 'Enter') {
        juego.reiniciarJuego()
    }
}

const paddleSound = new Audio('sounds/paddle_Hit.wav');
const lostSound = new Audio('sounds/Game_lost.wav');


function checkCollision() {
    if (ballHitsPaddle) {
        
        paddleSound.currentTime = 0;
        paddleSound.play();
    }
    if (ballHitsBrick) {
        lostSound.currentTime = 0;
        lostSound.play();
    }
}

