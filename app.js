// Identificar las necesarias para arkanoid
// Classes: Bloque, pelota, pala, juego

class Bloque {
    constructor(x, y, w, h, vidas = 1) {
        this.x = x
        this.y = y
        this.w = w
        this.h = h
        this.color = "white"
        this.visible = true
        this.vidas = vidas
    }

    mostrar() {
        if (!this.visible) return
        fill(this.color)
        rect(this.x, this.y, this.w, this.h)
    }

    recibirGolpe() {
        if (!this.visible) return false
        this.vidas -= 1
        if (this.vidas <= 0) {
            this.visible = false
        }
        return !this.visible
    }
}

class Pelota {
    constructor(x, y, r) {
        this.x = x
        this.y = y
        this.vx = 3
        this.vy = -3
        this.r = r
        this.color = "green"
        this.visible = true
        this.iniciada = false
    }

    mostrar() {
        if (!this.visible) return
        fill(this.color)
        circle(this.x, this.y, this.r)
    }

    mover() {
        if (!this.iniciada) return
        this.y += this.vy
        this.x += this.vx
    }

    iniciar() {
        this.iniciada = true
    }

    detener() {
        this.iniciada = false
    }

    reiniciar(x, y) {
        this.x = x
        this.y = y
        this.vx = 3
        this.vy = -3
        this.detener()
    }

    reboteParedes(ancho, alto) {
        if (this.x - this.r <= 0 || this.x + this.r >= ancho) {
            this.vx *= -1
        }
        if (this.y - this.r <= 0) {
            this.vy *= -1
        }
    }

    rebotePala(pala) {
        if (this.y + this.r < pala.y) return false
        if (this.y - this.r > pala.y + pala.h) return false
        if (this.x + this.r < pala.x) return false
        if (this.x - this.r > pala.x + pala.w) return false

        const centroPala = pala.x + pala.w / 2
        const distancia = (this.x - centroPala) / (pala.w / 2)
        this.vx = distancia * 4
        this.vy *= -1
        this.y = pala.y - this.r - 1
        return true
    }

    reboteBloque(bloque) {
        if (!bloque.visible) return false
        if (this.x + this.r < bloque.x) return false
        if (this.x - this.r > bloque.x + bloque.w) return false
        if (this.y + this.r < bloque.y) return false
        if (this.y - this.r > bloque.y + bloque.h) return false

        const centroX = bloque.x + bloque.w / 2
        const centroY = bloque.y + bloque.h / 2
        const dx = this.x - centroX
        const dy = this.y - centroY
        const absDx = Math.abs(dx)
        const absDy = Math.abs(dy)

        if (absDx > absDy) {
            this.vx *= -1
        } else {
            this.vy *= -1
        }
        return true
    }

    fueraDePantalla(alto) {
        return this.y - this.r > alto
    }
}

class Pala {
    constructor(x, y, w, h) {
        this.x = x
        this.y = y
        this.w = w
        this.h = h
        this.color = "blue"
        this.velocidad = 6
    }

    mostrar() {
        fill(this.color)
        rect(this.x, this.y, this.w, this.h)
    }

    mover(ancho) {
        if (keyIsDown(LEFT_ARROW)) {
            this.x -= this.velocidad
        }
        if (keyIsDown(RIGHT_ARROW)) {
            this.x += this.velocidad
        }
        this.x = constrain(this.x, 0, ancho - this.w)
    }
}

class Juego {
    constructor() {
        this.ancho = 1000
        this.alto = 600
        this.estado = true
        this.puntuacion = 0
        this.vidas = 3
        this.textoPuntuacion = ""
        this.pala = new Pala(450, 560, 100, 15)
        this.pelota = new Pelota(500, 540, 10)
        this.bloques = []
        this.crearBloques()
    }

    crearBloques() {
        this.bloques = []
        const filas = 4
        const columnas = 10
        const separacion = 8
        const anchoBloque = 80
        const altoBloque = 18
        const offsetX = 40
        const offsetY = 60
        for (let f = 0; f < filas; f += 1) {
            for (let c = 0; c < columnas; c += 1) {
                const x = offsetX + c * (anchoBloque + separacion)
                const y = offsetY + f * (altoBloque + separacion)
                const vidas = f === 0 ? 2 : 1
                const bloque = new Bloque(x, y, anchoBloque, altoBloque, vidas)
                bloque.color = f === 0 ? "orange" : "white"
                this.bloques.push(bloque)
            }
        }
    }

    empezarJuego() {
        this.estado = true
        this.puntuacion = 0
        this.vidas = 3
        this.crearBloques()
        this.pelota.reiniciar(this.pala.x + this.pala.w / 2, this.pala.y - 12)
    }

    perderVida() {
        this.vidas -= 1
        if (this.vidas <= 0) {
            this.estado = false
            return
        }
        this.pelota.reiniciar(this.pala.x + this.pala.w / 2, this.pala.y - 12)
    }

    ganarMapa() {
        return this.bloques.every((bloque) => !bloque.visible)
    }

    mostrarElemJuego() {
        background(63, 197, 212)
        this.pala.mover(this.ancho)
        if (!this.pelota.iniciada) {
            this.pelota.x = this.pala.x + this.pala.w / 2
            this.pelota.y = this.pala.y - 12
        }
        this.pelota.mover()
        this.pelota.reboteParedes(this.ancho, this.alto)
        this.pelota.rebotePala(this.pala)

        for (const bloque of this.bloques) {
            if (this.pelota.reboteBloque(bloque)) {
                if (bloque.recibirGolpe()) {
                    this.puntuacion += 10
                } else {
                    this.puntuacion += 5
                }
            }
        }

        if (this.pelota.fueraDePantalla(this.alto)) {
            this.perderVida()
        }

        for (const bloque of this.bloques) {
            bloque.mostrar()
        }
        this.pala.mostrar()
        this.pelota.mostrar()

        fill("black")
        textSize(18)
        text(`Puntos: ${this.puntuacion}`, 20, 25)
        text(`Vidas: ${this.vidas}`, 20, 50)

        if (!this.estado) {
            textSize(32)
            text("Juego terminado", 380, 300)
        }
        if (this.ganarMapa()) {
            textSize(32)
            text("Ganaste!", 430, 300)
            this.estado = false
        }
    }
}

let juego

function setup() {
    juego = new Juego()
    createCanvas(juego.ancho, juego.alto)
}

function draw() {
    if (!juego.estado) {
        background(63, 197, 212)
        fill("black")
        textSize(24)
        text("Presiona ESPACIO para reiniciar", 270, 350)
        return
    }
    juego.mostrarElemJuego()
}

function keyPressed() {
    if (keyCode === 32) {
        if (!juego.estado || !juego.pelota.iniciada) {
            if (!juego.estado) {
                juego.empezarJuego()
            }
            juego.pelota.iniciar()
        }
    }
}
