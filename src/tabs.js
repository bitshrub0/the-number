function switchTab(mode){
    if (!isTabUnlocked(mode)) return
    document.getElementById(`${data.nav.current}Page`).style.display = 'none'

    data.nav.current = mode
    document.getElementById(`${mode}Page`).style.display = 'flex'

    if(!tabsWithoutSubtabs.includes(mode)) switchSubtab(data.nav.subtabs[mode], mode)

}

const tabsWithoutSubtabs = ['number', 'settings', 'suggestion']

const defaultSubTabs = {

}

function switchSubtab(tab, mode){
    if(!isTabUnlocked(tab)) return

    document.getElementById(`${data.nav.subtabs[mode]}SubPage`).style.display = 'none'
    document.getElementById(`${tab}SubPage`).style.display = 'flex'
    data.nav.subtabs[mode] = tab

}

function isTabUnlocked(t){
    switch (t) { 

        default: return true
    }
}

let getSubtab = (mode) => data.nav.subtabs[mode]