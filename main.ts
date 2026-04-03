controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    info.changeScoreBy(1)
    star = sprites.createProjectileFromSprite(simplified.chooseRandomImage(assets.image`star`, assets.image`rose`), audience, randint(-80, 80), randint(-50, -100))
})
info.onCountdownEnd(function () {
    game.setGameOverEffect(true, effects.confetti)
    game.gameOver(true)
})
controller.A.onEvent(ControllerButtonEvent.Released, function () {
    audience.setImage(assets.image`clap1`)
})
let star: Sprite = null
let audience: Sprite = null
scene.setBackgroundImage(assets.image`stage`)
info.changeScoreBy(0)
audience = sprites.create(assets.image`clap1`, SpriteKind.Player)
let talent = sprites.create(assets.image`singing bear`, SpriteKind.Player)
talent.bottom = 115
game.splash("Press (A) to play!")
audience.bottom = 120
audience.setImage(assets.image`clap2`)
music.play(music.createSong(hex`0078000408020105001c000f0a006400f4010a0000040000000000000000000000000000000002300000000400012708000c00012410001400012718001c00012420002400012728002c00012430003400012738003c000124`), music.PlaybackMode.InBackground)
