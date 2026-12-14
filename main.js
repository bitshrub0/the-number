load()
function updateComments() {
    let loop = display.times.length - 1
    let comment = "test"
    while (loop >= 0) {
        if (display.times[loop] <= data.number) {
            comment = display.comments[loop]
            break
        }
    loop--
    }
    return comment
}
// display stuff
function updateText() {
    document.getElementById("settings-container").style.display = "flex"
    document.getElementById("number").innerText = `${format(data.number, data.precision)}`
    document.getElementById("timeWasted").innerText = `${formatTime(data.number, 2)}`
    document.getElementById("title").innerText = `The ${data.number.toFixed(0)} Number`
    if (data.numMod < 0.25) {
        let jokeVal = jokes[ranInt(jokes.length)] // jokes!
        let jokeVal2 = jokes[ranInt2(jokes.length)] // more jokes!
        document.getElementById("joke2").innerText = `${jokeVal2}`
    }
    // comments bit
    let loop = display.times.length - 1
    let comment = "Welcome!"
    while (loop >= 0) {
        if (display.times[loop] <= data.number) {
            comment = display.comments[loop]
            break
        }
    loop--
    }
    document.getElementById("comment1").innerText = `${comment}`
    // news ticker font
    const newsEl = document.getElementById('news')
    newsEl.style.setProperty('font-family', '"DejaVu Sans Mono", "Lucida Sans Unicode", monospace', 'important')
}

function mainLoop() {
    let diff = (Math.floor(Date.now() - data.time))/1000
    data.number += diff
    data.time = Date.now()
    data.random = Math.random()
    data.numMod = data.number % 10
    if (data.numMod > 10) {
        data.numMod -= 10
    }
    updateText()
}

window.setInterval(function(){
    mainLoop()
}, 17);