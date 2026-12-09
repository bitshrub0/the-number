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