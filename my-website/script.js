const defaultSettings = {
    theme: "light",
    compactMode: false,
    fontSize: 16,
    manualTheme: false,
};

let settings = {
    theme: defaultSettings.theme,
    compactMode: defaultSettings.compactMode,
    fontSize: defaultSettings.fontSize,
    manualTheme: defaultSettings.manualTheme,

    reset(){
        this.theme = defaultSettings.theme;
        this.compactMode = defaultSettings.compactMode;
        this.fontSize = defaultSettings.fontSize;
        this.manualTheme = defaultSettings.manualTheme;
    }
};

const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")

function applySettings(currentSettings) {
    document.body.style.fontSize = 
        currentSettings.fontSize + "px";


    document.body.classList.toggle(
        "dark-mode",
        currentSettings.theme === "dark"
    );  

    document.body.classList.toggle(
        "compact-mode",
        currentSettings.compactMode
    );  
    
if (document.getElementById("themeSelect")) {

    document.getElementById("themeSelect").value = 
        currentSettings.theme;

    document.getElementById("fontSizeDisplay").textContent = 
        currentSettings.fontSize + "px";

    document.getElementById("compactToggle").checked = 
        currentSettings.compactMode;
    }
}

function updateFontSize(newSize) {
    settings.fontSize = newSize;
    applySettings(settings);
    saveSettings();
}

function updateTheme(newTheme) {
    settings.theme = newTheme;
    settings.manualTheme = true;
    applySettings(settings);
    saveSettings();
}

function updateCompactMode(isCompact) {
    settings.compactMode = isCompact;
    applySettings(settings);
    saveSettings();
}

if (document.getElementById("themeSelect")) {
    document.getElementById("themeSelect").addEventListener("change", function() {
        updateTheme(this.value);
    });

    document.getElementById("increaseFont").addEventListener("click", function() {
        updateFontSize(Math.min(settings.fontSize + 2, 30));
    
    });

    document.getElementById("decreaseFont").addEventListener("click", function() {
        updateFontSize(Math.max(settings.fontSize - 2, 12));

    });

    document.getElementById("compactToggle").addEventListener("change", function() {
        updateCompactMode(this.checked);
    
    });

    document.getElementById("resetSettings").addEventListener("click", function() {
        
        settings.reset();

        applySettings(settings);
        applySystemTheme();
        saveSettings();

    });
}

function saveSettings(){
    localStorage.setItem("websiteSettings", JSON.stringify(settings));
}

function loadSettings(){
    const savedSettings = localStorage.getItem("websiteSettings");

    if (savedSettings) {
        Object.assign(settings, JSON.parse(savedSettings));
    }

    applySettings(settings);
}

function applySystemTheme () {
    if (!settings.manualTheme) {
        settings.theme = systemTheme.matches ? "dark" : "light";
        applySettings(settings);
    }
}

systemTheme.addEventListener("change", function() {
    applySystemTheme();
});

loadSettings();
applySystemTheme();

let favorites = [];
let favoriteButtons = document.querySelectorAll(".favoriteButton");
let favoritesList = document.getElementById("favoritesList");
let savedFavorites = localStorage.getItem("favoriteProjects");

if (savedFavorites) {
    favorites = JSON.parse(savedFavorites);
}

favoriteButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        let project = button.dataset.project;

        if (favorites.includes(project)) {
            favorites = favorites.filter(function(item) {
                return item !== project;
            });
        } else {
            favorites.push(project);
        }

        localStorage.setItem("favoriteProjects", JSON.stringify(favorites));
        updateFavorites();
    });
});

function updateFavorites() {
    if (!favoritesList) return;


    favoritesList.innerHTML = "";

    if (favorites.length === 0) {
        favoritesList.innerHTML = "<li> No favorites added yet </li>"
    }

    for (let project of favorites){
    let item = document.createElement("li");
    item.textContent = project;
    favoritesList.appendChild(item);
    }

    favoriteButtons.forEach(function(button) {
        if (favorites.includes(button.dataset.project)) {
            button.textContent = "Remove from favorites"
        } else {
            button.textContent = "Add to favorites"
        }
    });
}

updateFavorites();