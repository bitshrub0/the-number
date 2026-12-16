function getData() {
    return {
        number: 0,
        time: Date.now(),
        precision: 1,
        numMod: 0,
        random: Math.random(),
        nav: {
            current: "number",
        },
    }
}

let data = getData()

// saving and loading
function save(){
    window.localStorage.setItem('bitshrubNumber', JSON.stringify(data))
}

function load() {
    let savedata = JSON.parse(localStorage.getItem('bitshrubNumber'))
    if (savedata !== null) {
        Object.assign(data, savedata)
        if (!data.nav) data.nav = { current: "number" }
    }
    display = getDisplay()
    window.addEventListener("DOMContentLoaded", () => {
        goNews();
    })
    window.addEventListener("DOMContentLoaded", () => {
        loadList();
    })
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
    data = Object.assign(getData(), JSON.parse(atob(importedData)))
    save()
    location.reload()
}

// hard reset
function hardReset(){
    let check = confirm("Are you sure you want to delete your data and reset progress?")
    if (check) {
        data = getData()
        window.localStorage.removeItem('bitshrubNumber')
        location.reload()
    }
}

window.setInterval(function(){
    save()
}, 100);

window.onload = function (){
    load()
}