let programa = 0
let estatLlum = 0
input.onButtonPressed(Button.A, function () {
    programa = 4
    estatLlum = 0
    basic.showString("R4")
})
input.onButtonPressed(Button.B, function () {
    programa = 5
    estatLlum = 0
    basic.showString("R5")
})
basic.forever(function () {
    if (programa == 4) {
        if (input.temperature() > 22) {
            basic.showString("calor")
        } else {
            basic.showString("fred")
        }
        basic.pause(500)
    }
    if (programa == 5) {
        if (input.lightLevel() > 200 && estatLlum != 1) {
            estatLlum = 1
            music.playMelody("C5 B A G F E D C5 ", 120)
        } else if (input.lightLevel() < 50 && estatLlum != 2) {
            estatLlum = 2
            music.playMelody("C E G C5 G E C - ", 100)
        } else if (input.lightLevel() >= 50 && input.lightLevel() <= 200) {
            estatLlum = 0
        }
        basic.pause(100)
    }
})
