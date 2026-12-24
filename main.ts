let B = 0
let G = 0
let R = 0
let valor = neopixel.create(DigitalPin.P15, 4, NeoPixelMode.RGB)
basic.forever(function () {
    R = randint(0, 255)
    G = randint(0, 255)
    B = randint(0, 255)
    valor.showColor(neopixel.rgb(R, G, B))
    basic.pause(500)
})
