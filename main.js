function mainLoop() {
    let diff = (Math.floor(Date.now() - data.time))/1000
    data.number += diff
    data.time = Date.now()
    updateText()
}

window.setInterval(function(){
    mainLoop()
}, 40);