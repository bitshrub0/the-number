function switchTab(mode) {
    document.getElementById('numberPage').style.display = 'none'
    document.getElementById('settingsPage').style.display = 'none'
    document.getElementById('suggestionPage').style.display = 'none'

    if (data && data.nav) {
        data.nav.current = mode
    }
    
    document.getElementById(`${mode}Page`).style.display = 'flex'
}