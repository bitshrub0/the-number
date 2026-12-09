let data = {
    number: 0,
    time: Date.now(),
    precision: 1,
    numMod: 0,
    random: Math.random(),
};

//saving and loading
function save(){
    window.localStorage.setItem('bitshrubNumber', JSON.stringify(data))
}
function load() {
    let savedata = localStorage.getItem('bitshrubNumber')
    if (savedata) {
        let parsed = JSON.parse(savedata)
        data.number = parsed.number || 0
        data.time = Date.now()
        data.numMod = data.number % 10
    }
}

//hard reset
function hardReset(){
    window.localStorage.removeItem('bitshrubNumber')
    location.reload()
}

window.setInterval(function(){
    save()
}, 100);

window.onload = function (){
    load()
}