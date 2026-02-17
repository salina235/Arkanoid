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

class Menu {
    constructor() {
        this.activo = true
    }
    
    mostrar() {
        background(63, 197, 212)
        fill("black")
        textSize(60)
        text("ARKANOID", 300, 250)
        
        textSize(30)
        fill("red")
        text("JUGAR", 450, 350)
        
        textSize(15)
        fill("black")
        text("Presiona ENTER para empezar", 350, 450)
    }
    
    keyPressed() {
        if (key === 'Enter') {
            this.activo = false
        }
    }
}

class Juego {
    constructor() {
        this.jugador = new Jugador(500, 550, 150, 10)
        this.pelota = new Pelota(500, 300, 10)
        this.bloques = []
        this.nivel = 1
        this.crearBloques()
        
        this.estado = true
        this.puntuacion = 0
        this.vidas = 3
    }
    
    crearBloques() {
        this.bloques = []
        let filas = 5
        let columnas = 12
        let anchoBloque = 70
        let altoBloque = 18
        let inicioX = 30
        let inicioY = 60
        let espacio = 8
       
        let colores = ["red", "orange", "yellow", "green", "blue"]
        
        for (let fila = 0; fila < filas; fila++) {
            for (let col = 0; col < columnas; col++) {
                let x = inicioX + col * (anchoBloque + espacio)
                let y = inicioY + fila * (altoBloque + espacio)
                let bloque = new Bloque(x, y, anchoBloque, altoBloque)
                bloque.color = colores[fila % colores.length]
                this.bloques.push(bloque)
            }
        }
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
    
    siguienteNivel() {
        if (this.bloques.every(bloque => !bloque.visible)) {
            if (this.nivel < 3) {
                this.nivel++
                this.crearBloques()
                this.pelota.reiniciar()
            } else {
                this.estado = false
            }
        }
    }
    
    mostrarElemJuego() {
        background(63, 197, 212)
        
        if (this.estado) {
            fill("black")
            textSize(20)
            text("Puntuación: " + this.puntuacion, 20, 30)
            text("Vidas: " + this.vidas, 750, 30)
            text("Nivel: " + this.nivel, 900, 30)
            
            this.pelota.mover()
            this.pelota.mostrar()
            
            this.bloques.forEach(bloque => {
                if (bloque.visible) {
                    bloque.mostrar()
                    if (this.pelota.hitBloque(bloque)) {
                        bloque.visible = false
                        this.puntuacion += 10
                        this.pelota.vy *= -1
                    }
                }
            })
            
            this.pelota.rebotarPala(this.jugador)
            this.jugador.mostrarPala()
            this.jugador.moverPlata()
            this.siguienteNivel()
            
            if (this.pelota.y + this.pelota.r / 2 > height) {
                this.perderVida()
            }
        } else {
            fill("black")
            if (this.nivel >= 3 && this.bloques.every(b => !b.visible)) {
                textSize(40)
                text("¡GANASTE!", 350, 250)
            } else {
                textSize(40)
                text("GAME OVER", 350, 250)
            }
            textSize(20)
            text("Puntuación: " + this.puntuacion, 400, 320)
            
            // PLAY AGAIN OPTIONS
            textSize(25)
            fill("red")
            text("¿JUGAR DE NUEVO?", 370, 400)
            
            textSize(20)
            fill("black")
            text("Presiona R para Reiniciar", 370, 450)
            text("Presiona M para Menú", 390, 490)
        }
    }
   
    reiniciarJuego() {
        this.vidas = 3
        this.puntuacion = 0
        this.nivel = 1
        this.estado = true
        this.pelota.reiniciar()
        this.crearBloques()
    }
}

let juego
let menu
let estadoJuego = "MENU"

function setup() {
    createCanvas(1000, 600)
    menu = new Menu()
}

function draw() {
    if (estadoJuego === "MENU") {
        menu.mostrar()
    } else if (estadoJuego === "JUGANDO") {
        juego.mostrarElemJuego()
    }
}

function keyPressed() {
    if (estadoJuego === "MENU") {
        menu.keyPressed()
        if (!menu.activo) {
            estadoJuego = "JUGANDO"
            juego = new Juego()
        }
    } else if (estadoJuego === "JUGANDO") {
        if (key === 'm' || key === 'M') {
            estadoJuego = "MENU"
            menu.activo = true
        }
        
        if (key === 'r' || key === 'R') {
            juego.reiniciarJuego()
        }
    }
}