/**
 * ======================================
 * 
 * DRAW LED DOT
 * 
 * ======================================
 */
/**
 * ======================================
 * 
 * DRAW DARK LED MATRIX BACKGROUND
 * 
 * ======================================
 */
/**
 * ======================================
 * 
 * DRAW DENSE GREEN LED ARCHES
 * 
 * ======================================
 */
/**
 * ======================================
 * 
 * DRAW RADIAL RAINBOW LED RAYS
 * 
 * ======================================
 */
/**
 * ======================================
 * 
 * DRAW RADIAL CENTER LIGHTS
 * 
 * ======================================
 */
/**
 * ======================================
 * 
 * COMPLETE RGB LED LIGHT SHOW
 * 
 * ======================================
 */
/**
 * ======================================
 * 
 * ANIMATE THE RGB LED MATRIX
 * 
 * ======================================
 */
/**
 * ======================================
 * 
 * LED COLOR PALETTE
 * 
 * ======================================
 * 
 * 1 White
 * 
 * 2 Red
 * 
 * 3 Pink
 * 
 * 4 Orange
 * 
 * 5 Yellow
 * 
 * 6 Teal
 * 
 * 7 Green
 * 
 * 8 Blue
 * 
 * 9 Light Blue
 * 
 * 10 Purple
 * 
 * 11 Light Purple
 * 
 * 12 Dark Purple
 * 
 * 15 Black
 */
/**
 * ======================================
 * 
 * INITIALIZE LED DISPLAY
 * 
 * ======================================
 */
function drawLightShow (phase: number) {
    // Reset display
    ledPanel.fill(15)
    // Dark background LED texture
    drawMatrixBackground()
    // Two lower radial centers
    leftX = 32
    rightX = 94
    centerY = 74
    // Green LED arches at the top
    drawGreenArch(42, centerY)
    drawGreenArch(102, centerY)
    // Left rainbow radial rays
    drawRadialRays(leftX, centerY, phase, false)
    // Right rainbow radial rays
    drawRadialRays(rightX, centerY, phase + 3, true)
    // Bright LED centers
    drawRadialCenter(leftX, centerY)
    drawRadialCenter(rightX, centerY)
}
function drawGreenArch (cx: number, cy: number) {
    // Multiple curved LED layers
    for (let layer = 0; layer <= 5; layer++) {
        radiusX = 30 - layer * 2
        radiusY = 62 - layer * 4
        for (let deg = 0; deg <= 180; deg += 4) {

            let angle = deg * Math.PI / 180

            let x2 = cx + Math.cos(angle) * radiusX

            let y2 = cy - Math.sin(angle) * radiusY

            let color = 7

            if (layer % 2 == 1) {
                color = 6
            }

            if (deg % 12 == 0) {
                color = 7
            }

            drawLedDot(x2, y2, color, 2)
        }
    }
}
function drawLedDot (x: number, y: number, color: number, size: number) {
    x = Math.round(x)
    y = Math.round(y)
    if (x >= 0 && x < 160 && y >= 0 && y < 120) {
        ledPanel.fillRect(x, y, size, size, color)
    }
}
function drawRadialCenter (cx: number, cy: number) {
    // Bright central LED
    drawLedDot(cx - 1, cy - 1, 1, 3)
    // RGB surrounding lights
    drawLedDot(cx - 5, cy, 3, 2)
    drawLedDot(cx + 4, cy, 9, 2)
    drawLedDot(cx, cy - 5, 6, 2)
    drawLedDot(cx, cy + 4, 4, 2)
    drawLedDot(cx - 3, cy - 3, 10, 2)
    drawLedDot(cx + 3, cy + 3, 8, 2)
}
function drawRadialRays (cx: number, cy: number, phase: number, mirrored: boolean) {
    // 24 radial directions
    for (let ray = 0; ray <= 23; ray++) {
        // Calculate ray angle
        degrees = ray * 15 + phase * 0.45
        if (mirrored) {
            degrees = 180 - ray * 15 - phase * 0.45
        }
        angle2 = degrees * Math.PI / 180
        // Animate the ray lengths
        wave = Math.sin(ray * 1.17 + phase * 0.09 + (mirrored ? 1.4 : 0))
        maxRadius = 17 + Math.round((wave + 1) * 21)
        // Change LED colors over time
        colorShift = Math.floor(phase / 5)
        ledColor = rayColors[(ray + colorShift + (mirrored ? 2 : 0)) % rayColors.length]
        for (let r = 10; r <= maxRadius; r += 4) {

            // Slight curved movement
            let bend = Math.sin(
                r * 0.12 + ray * 0.7 + phase * 0.05
            ) * 1.2

            let x3 = cx +
                Math.cos(angle2) * r -
                Math.sin(angle2) * bend

            let y3 = cy +
                Math.sin(angle2) * r +
                Math.cos(angle2) * bend

            drawLedDot(
                x3, y3, ledColor, 2
            )

            // Bright white LED highlights
            if (r >= maxRadius - 3 && ray % 4 == 0) {

                drawLedDot(x3, y3, 1, 2)

            }
        }
    }
}
function drawMatrixBackground () {
    for (let x = 2; x < 160; x += 6) {

        for (let y = 2; y < 120; y += 6) {

            drawLedDot(x, y, 12, 1)

        }
    }
}
let ledColor = 0
let colorShift = 0
let maxRadius = 0
let wave = 0
let angle2 = 0
let degrees = 0
let y = 0
let x = 0
let radiusY = 0
let radiusX = 0
let centerY = 0
let rightX = 0
let leftX = 0
let ledPanel: Image = null
let rayColors: number[] = []
rayColors = [
2,
3,
10,
11,
8,
9,
6,
7,
4,
5
]
ledPanel = image.create(160, 120)
ledPanel.fill(15)
scene.setBackgroundImage(ledPanel)
// Initial display
let frame = 0
drawLightShow(frame)
game.onUpdateInterval(120, function () {
    // Increase animation phase
    frame += 1
    // Redraw all LED patterns
    drawLightShow(frame)
})
