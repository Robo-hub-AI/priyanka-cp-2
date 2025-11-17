input.onButtonPressed(Button.AB, function () {
    basic.showIcon(IconNames.Confused)
    music.setVolume(255)
    music.play(music.builtinPlayableSoundEffect(soundExpression.soaring), music.PlaybackMode.UntilDone)
    basic.pause(100)
    music.play(music.builtinPlayableSoundEffect(soundExpression.hello), music.PlaybackMode.UntilDone)
    basic.clearScreen()
})
