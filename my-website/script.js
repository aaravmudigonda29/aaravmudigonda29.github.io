const defaultSettings = {
    theme: "light",
    compactMode: false,
    fontSize: 16,
};

let settings = {
    theme: defaultSettings.theme,
    compactMode: defaultSettings.compactMode,
    fontSize: defaultSettings.fontSize,
}

function applySettings(currentSettings) {
    document.body.style.fontSize = 
        currentSettings.fontSize + "px";

    document.body.classList.toggle(
        "dark-mode",
        currentSettings.theme === "dark"
    );  
}
