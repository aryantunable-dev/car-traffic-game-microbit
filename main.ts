// Move Left
input.onButtonPressed(Button.A, function () {
    if (!(gameOver) && car1.get(LedSpriteProperty.X) > 0) {
        car1.change(LedSpriteProperty.X, -1)
        car2.change(LedSpriteProperty.X, -1)
    }
})
// Move Right
input.onButtonPressed(Button.B, function () {
    if (!(gameOver) && car2.get(LedSpriteProperty.X) < 4) {
        car1.change(LedSpriteProperty.X, 1)
        car2.change(LedSpriteProperty.X, 1)
    }
})
// Restart Game on Logo Touch
input.onLogoEvent(TouchButtonEvent.Touched, function () {
    control.reset()
})
let obs2: game.LedSprite = null
let score = 0
let gameOver = false
let car2: game.LedSprite = null
let car1: game.LedSprite = null
let speed = 500
// Create 2x1 wide car
car1 = game.createSprite(1, 4)
car2 = game.createSprite(2, 4)
let obs1 = game.createSprite(randint(0, 4), 0)
// Main Game Loop
basic.forever(function () {
    if (gameOver) {
        return
    }
    // 1. Pause first so the screen actually renders the LEDs where they are
    basic.pause(speed)
    // 2. Obstacle 1 Movement & Reset
    if (obs1.get(LedSpriteProperty.Y) == 4) {
        // It sat at the bottom during the pause, time to score and reset!
        score += 1
        speed = Math.max(120, 500 - score * 10)
        obs1.set(LedSpriteProperty.Y, 0)
        obs1.set(LedSpriteProperty.X, randint(0, 4))
    } else {
        // It hasn't hit the bottom, keep moving down
        obs1.change(LedSpriteProperty.Y, 1)
    }
    // 3. Obstacle 2 Movement & Reset
    if (obs2 != null) {
        if (obs2.get(LedSpriteProperty.Y) == 4) {
            score += 1
            speed = Math.max(120, 500 - score * 10)
            obs2.set(LedSpriteProperty.Y, 0)
            obs2.set(LedSpriteProperty.X, randint(0, 4))
        } else {
            obs2.change(LedSpriteProperty.Y, 1)
        }
    }
    // 4. Check Collisions AFTER movement
    if (obs1.isTouching(car1) || obs1.isTouching(car2)) {
        gameOver = true
    }
    if (obs2 != null && (obs2.isTouching(car1) || obs2.isTouching(car2))) {
        gameOver = true
    }
    // 5. Game Over Sequence
    if (gameOver) {
        music.play(music.stringPlayable("F G B - A - G - ", 250), music.PlaybackMode.InBackground)
        car1.set(LedSpriteProperty.Brightness, 0)
        car2.set(LedSpriteProperty.Brightness, 0)
        obs1.set(LedSpriteProperty.Brightness, 0)
        if (obs2 != null) {
            obs2.set(LedSpriteProperty.Brightness, 0)
        }
        for (let index = 0; index < 10; index++) {
            basic.showNumber(score)
        }
        return
    }
    // 6. Spawn logic for the second staggered obstacle
    if (score >= 5 && obs2 == null && obs1.get(LedSpriteProperty.Y) == 2) {
        obs2 = game.createSprite(randint(0, 4), 0)
    }
})
