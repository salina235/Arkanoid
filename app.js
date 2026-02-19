
class Bloque {
    constructor(x, y, w, h, color) {
        this.x = x
        this.y = y
        this.w = w
        this.h = h
        this.color = color
        this.visible = true
    }
    
    mostrar() {
        if (!this.visible) return
        stroke(0)
        strokeWeight(1)
        fill(this.color)
        rect(this.x, this.y, this.w, this.h)
    }
    
    soltarObjeto() {
      
    }
}

class Pelota {
    constructor(x, y, r) {
        this.x = x
        this.y = y
        this.vx = 0
        this.vy = 2
        this.r = r
        this.color = "green"
        this.visible = true
        this.activeMovimiento = false
        this.tiempoReinicio = 0
    }
    
    mostrar() {
        if (!this.visible) return
        stroke(0)
        strokeWeight(1)
        fill(this.color)
        circle(this.x, this.y, this.r)
    }
    
    mover() {
        this.y += this.vy
        this.x += this.vx
        this.rebotar()
        if(millis() - this.tiempoReinicio > 1000 && !this.activeMovimiento){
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
        if(this.x - this.r/2 < 0 || this.x + this.r/2 > width){
            this.vx *= -1
        } else if(this.y - this.r/2 <= 0){
            this.vy *= -1
        }
    }
    
    colisionPala(pala) {
        if(this.x + this.r/2 > pala.x && this.x - this.r/2 < pala.x + pala.w && this.y + this.r/2 > pala.y && this.y - this.r/2 < pala.y + pala.h) {
            if(this.vy > 0) {
                this.vy *= -1
                this.vx += (this.x - (pala.x + pala.w/2)) * 0.2
            }
        }
    }
    
    colisionBloque(bloque) {
        if(!bloque.visible) return false
        
        let colision = false
        
        if(this.x + this.r/2 > bloque.x && this.x - this.r/2 < bloque.x + bloque.w && this.y + this.r/2 > bloque.y && this.y - this.r/2 < bloque.y + bloque.h) {
            
            let izquierda = Math.abs(this.x + this.r/2 - bloque.x)
            let derecha = Math.abs(this.x - this.r/2 - (bloque.x + bloque.w))
            let arriba = Math.abs(this.y + this.r/2 - bloque.y)
            let abajo = Math.abs(this.y - this.r/2 - (bloque.y + bloque.h))
            
            let min = Math.min(izquierda, derecha, arriba, abajo)
            
            if(min == izquierda || min == derecha) {
                this.vx *= -1
            } else {
                this.vy *= -1
            }
            
            bloque.visible = false
             juego.puntuacion += 10 
            colision = true
        }
        
        return colision
    }
    
}

class Pala {
    constructor(x, y, w, h) {
        this.x = x
        this.y = y
        this.w = w
        this.h = h
        this.velocidad = 7
        this.color = "black"
    }
    
    moverPlata() {
        this.x = mouseX - this.w/2
        this.x = constrain(this.x, 0, width - this.w)
    }
    
    mostrarPala() {
        stroke(0)
        strokeWeight(1)
        fill(this.color)
        rect(this.x, this.y, this.w, this.h)
    }
}

class Juego {
    constructor(x, y, w, h) {
        this.x = x
        this.y = y
        this.w = w
        this.h = h
        this.vidas = 3
         this.puntuacion = 0
    }
}

let pelota = new Pelota(500, 300, 10)
let pala = new Pala(500, 500, 150, 10)

let bloques = [
    
     new Bloque(50, 90, 100, 25, "red"),
    new Bloque(160, 90, 100, 25, "orange"),
    new Bloque(270, 90, 100, 25, "yellow"),
    new Bloque(380, 90, 100, 25, "green"),
    new Bloque(490, 90, 100, 25, "blue"),
    new Bloque(600, 90, 100, 25, "purple"),
    new Bloque(710, 90, 100, 25, "pink"),
    new Bloque(820, 90, 100, 25, "cyan"),   
    
  
    new Bloque(50, 50, 100, 25, "red"),
    new Bloque(160, 50, 100, 25, "orange"),
    new Bloque(270, 50, 100, 25, "yellow"),
    new Bloque(380, 50, 100, 25, "green"),
    new Bloque(490, 50, 100, 25, "blue"),
    new Bloque(600, 50, 100, 25, "purple"),
    new Bloque(710, 50, 100, 25, "pink"),
    new Bloque(820, 50, 100, 25, "cyan"),
    
    new Bloque(50, 130, 100, 25, "red"),
    new Bloque(160, 130, 100, 25, "orange"),
    new Bloque(270, 130, 100, 25, "yellow"),
    new Bloque(380, 130, 100, 25, "green"),
    new Bloque(490, 130, 100, 25, "blue"),
    new Bloque(600, 130, 100, 25, "purple"),
    new Bloque(710, 130, 100, 25, "pink"),
    new Bloque(820, 130, 100, 25, "cyan")
]
let juego = new Juego(0, 0, 1000, 600)


function setup() {
    createCanvas(1000, 600)
}

function draw() {
    background(63, 197, 212)
    
    pelota.mover()
    pelota.mostrar()
    pelota.colisionPala(pala)
    
    for(let i = 0; i < bloques.length; i++) {
        bloques[i].mostrar()
        pelota.colisionBloque(bloques[i])
    }
    
    pala.mostrarPala()
    pala.moverPlata()
    
    if (pelota.y > height) {
    juego.vidas--         
    pelota.reiniciar()
}


 fill(0)
 textSize(20)
 text("Vidas: " + juego.vidas, 20, 30) 

   if (juego.vidas <= 0) {
   
    background(63, 197, 212)
    textSize(50)
    textAlign(CENTER, CENTER)
    fill("red")
    text("GAME OVER", width/2, height/2 - 40)
    
    textSize(25)
    fill("black")
    text("Press Enter to restart", width/2, height/2 + 20)
    fill(0)
    textSize(20)
    text("Vidas: " + juego.vidas, 20, 30) 
    fill(0)
    text("Puntuación: " + juego.puntuacion, 20, 60)  
    
    noLoop()
}
}
function reiniciarJuego() {
    juego.vidas = 3
    juego.puntuacion = 0
    pelota.reiniciar()
   
    for(let bloque of bloques) {
        bloque.visible = true
    }
    
    loop()
}
function keyPressed() {
    if (key === 'Enter') {
        reiniciarJuego()
    }
}
function draw() {
    background(63, 197, 212)
    
    if (juego.vidas > 0) {
       
        pelota.mover()
        pelota.mostrar()
        pelota.colisionPala(pala)
        
        for(let i = 0; i < bloques.length; i++) {
            bloques[i].mostrar()
            pelota.colisionBloque(bloques[i])
        }
        
        pala.mostrarPala()
        pala.moverPlata()
        
        if (pelota.y > height) {
            juego.vidas--         
            pelota.reiniciar()
        }
        
       
        fill(0)
        textSize(20)
        textAlign(LEFT, TOP)
  
        text("Vidas: " + juego.vidas, 20, 30)
        text("Puntuación: " + juego.puntuacion, width - 150, 30)
        
    } else {
     
        background(63, 197, 212)
        textSize(50)
        textAlign(CENTER, CENTER)
        fill("red")
        text("GAME OVER", width/2, height/2 - 40)
        
        textSize(25)
        fill("black")
        text("Press Enter to restart", width/2, height/2 + 20)
        
       
        textSize(20)
        text("Puntuación final: " + juego.puntuacion, width/2, height/2 + 50)
        
        noLoop()
    }
}
