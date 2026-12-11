
// ==========================================
// INDUSTRICARE - MAIN JAVASCRIPT
// ==========================================


// 1. ΠΛΟΗΓΗΣΗ ΜΕΤΑΞΥ ΟΘΟΝΩΝ

const screens = document.querySelectorAll(".screen");

let currentScreen = "home";
const navigationHistory = [];

function showScreen(screenId, saveHistory = true) {

    const targetScreen = document.getElementById(screenId);

    if (!targetScreen) {
        console.error("Η σελίδα δεν βρέθηκε:", screenId);
        return;
    }

    // Αποθήκευση προηγούμενης σελίδας
    if (saveHistory && currentScreen !== screenId) {
        navigationHistory.push(currentScreen);
    }

    // Απόκρυψη όλων των οθονών
    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    // Εμφάνιση επιλεγμένης οθόνης
    targetScreen.classList.add("active");

    currentScreen = screenId;

    // Επιστροφή στην κορυφή
    window.scrollTo(0, 0);

    // Ενημέρωση διαστάσεων χάρτη
    if (screenId === "map") {
        setTimeout(() => {
            initializeMap();

            if (mapInstance) {
                mapInstance.invalidateSize();
            }
        }, 150);
    }
}


// 2. ΚΟΥΜΠΙΑ ΜΕΤΑΒΑΣΗΣ

document.querySelectorAll("[data-screen]").forEach(button => {

    button.addEventListener("click", () => {

        const destination = button.dataset.screen;

        showScreen(destination);

    });

});


// 3. ΚΟΥΜΠΙΑ ΠΙΣΩ

document.querySelectorAll("[data-back]").forEach(button => {

    button.addEventListener("click", () => {

        if (navigationHistory.length > 0) {

            const previousScreen = navigationHistory.pop();

            showScreen(previousScreen, false);

        } else {

            showScreen("home", false);

        }

    });

});


// 4. ΔΙΑΔΡΑΣΤΙΚΟΣ ΧΑΡΤΗΣ LEAFLET

let mapInstance = null;

function initializeMap() {

    if (mapInstance !== null) {
        return;
    }

    const mapElement = document.getElementById("service-map");

    if (!mapElement || typeof L === "undefined") {
        console.error("Δεν φορτώθηκε ο χάρτης Leaflet.");
        return;
    }

    // Δημιουργία χάρτη
    mapInstance = L.map("service-map").setView(
        [37.976, 23.725],
        11
    );

    // OpenStreetMap
    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
            maxZoom: 19
        }
    ).addTo(mapInstance);


    // ΕΝΔΕΙΚΤΙΚΑ ΤΕΧΝΙΚΑ ΚΕΝΤΡΑ

    const servicePoints = [

        {
            name: "Τεχνικό Κέντρο Αθήνας",
            position: [37.9838, 23.7275],
            description:
                "Τεχνική εξυπηρέτηση και επισκευές εξοπλισμού."
        },

        {
            name: "Τεχνικό Κέντρο Πειραιά",
            position: [37.9420, 23.6465],
            description:
                "Προληπτική συντήρηση και τεχνική διάγνωση."
        },

        {
            name: "Τεχνικό Κέντρο Καλλιθέας",
            position: [37.9600, 23.7000],
            description:
                "Έλεγχος εξοπλισμού και άμεση τεχνική υποστήριξη."
        }

    ];


    // Δημιουργία σημείων στον χάρτη

    servicePoints.forEach(point => {

        const marker = L.marker(point.position).addTo(mapInstance);

        const popupContent = document.createElement("div");

        const title = document.createElement("strong");
        title.textContent = point.name;

        const description = document.createElement("p");
        description.textContent = point.description;

        const requestButton = document.createElement("button");
        requestButton.textContent = "Υποβολή Αιτήματος";
        requestButton.className = "text-button";

        requestButton.addEventListener("click", () => {
            showScreen("support");
        });

        popupContent.appendChild(title);
        popupContent.appendChild(description);
        popupContent.appendChild(requestButton);

        marker.bindPopup(popupContent);

    });

}


// 5. ΦΟΡΜΑ ΥΠΟΣΤΗΡΙΞΗΣ

const supportForm = document.getElementById("support-form");

if (supportForm) {

    supportForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Έλεγχος υποχρεωτικών πεδίων
        if (!supportForm.checkValidity()) {
            supportForm.reportValidity();
            return;
        }

        // Προσομοίωση υποβολής
        alert("Το αίτημά σας υποβλήθηκε επιτυχώς!");

        // Καθαρισμός φόρμας
        supportForm.reset();

        // Μετάβαση στην επιβεβαίωση
        showScreen("success");

    });

}


// 6. ΕΚΚΙΝΗΣΗ ΕΦΑΡΜΟΓΗΣ

showScreen("home", false);

console.log("IndustriCare application loaded successfully.");