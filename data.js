let data = {
    number: 0,
    time: Date.now(),
    precision: 1,
    numMod: 0,
    random: Math.random(),
};

// saving and loading
function save(){
    window.localStorage.setItem('bitshrubNumber', JSON.stringify(data))
}

function load() {
    let savedata = JSON.parse(localStorage.getItem('bitshrubNumber'))
    if (savedata !== null) {
        data = savedata
    }
    display = getDisplay()
    window.addEventListener("DOMContentLoaded", () => {
        goNews();
    });
}

// exporting/importing
function exportSave(){
    save()
    let exportedData = btoa(JSON.stringify(data));
    const exportedDataText = document.createElement("textarea");
    exportedDataText.value = exportedData;
    document.body.appendChild(exportedDataText);
    exportedDataText.select();
    exportedDataText.setSelectionRange(0, 99999);
    document.execCommand("copy");
    document.body.removeChild(exportedDataText);
    alert(`Copied to clipboard!`);
}
function importSave(){
    let importedData = prompt("Paste your save data here!")
    data = Object.assign(getDefaultObject(), JSON.parse(atob(importedData)))
    save()
    location.reload()
}

// hard reset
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