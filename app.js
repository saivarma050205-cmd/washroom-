// Washroom Finder (LooLocator) - JavaScript Controller

// 1. Localization Dictionary
const translations = {
    en: {
        heroTitle: "Find the Nearest Washroom Instantly",
        heroSubtitle: "Never worry about finding a clean washroom in a new place again.",
        findNearby: "Find Nearby Washrooms",
        emergencyHero: "Emergency Nearest",
        featMap: "Live Interactive Map",
        featRatings: "Ratings & Cleanliness",
        featAccess: "Accessibility Filters",
        emergencyBtn: "Emergency",
        filterFree: "Free",
        filterPaid: "Paid",
        filterOpen: "Open Now",
        filterAccessible: "Accessible",
        filterRated: "4.0+ Stars",
        nearbyHeading: "Nearby Washrooms",
        reportNewBtn: "Add New",
        backList: "Back to list",
        backListFav: "Back to map",
        cleanlinessLabel: "Cleanliness:",
        distanceLbl: "Distance",
        walkLbl: "Walk Time",
        btnNavigate: "Navigate",
        btnShare: "Share",
        btnReport: "Report Issue",
        facilitiesHdr: "Available Facilities",
        reviewsHdr: "Reviews & Ratings",
        writeReview: "Write Review",
        savedHeading: "Saved Washrooms",
        modalReviewTitle: "Submit a Review",
        modalReportTitle: "Report / Add New Washroom",
        modalIssueTitle: "Report Issue",
        modalShareTitle: "Share Washroom Location",
        qrInstruction: "Scan this QR code to view directions on your phone."
    },
    es: {
        heroTitle: "Encuentra el Baño más Cercano al Instante",
        heroSubtitle: "No te preocupes por encontrar un baño limpio en un lugar nuevo.",
        findNearby: "Buscar Baños Cercanos",
        emergencyHero: "Emergencia Cercano",
        featMap: "Mapa Interactivo en Vivo",
        featRatings: "Calificaciones y Limpieza",
        featAccess: "Filtros de Accesibilidad",
        emergencyBtn: "Emergencia",
        filterFree: "Gratis",
        filterPaid: "De Pago",
        filterOpen: "Abierto Ahora",
        filterAccessible: "Accesible",
        filterRated: "4.0+ Estrellas",
        nearbyHeading: "Baños Cercanos",
        reportNewBtn: "Añadir",
        backList: "Volver a la lista",
        backListFav: "Volver al mapa",
        cleanlinessLabel: "Limpieza:",
        distanceLbl: "Distancia",
        walkLbl: "Tiempo a pie",
        btnNavigate: "Navegar",
        btnShare: "Compartir",
        btnReport: "Reportar Problema",
        facilitiesHdr: "Instalaciones Disponibles",
        reviewsHdr: "Opiniones y Calificaciones",
        writeReview: "Escribir Opinión",
        savedHeading: "Baños Guardados",
        modalReviewTitle: "Enviar una Opinión",
        modalReportTitle: "Reportar / Añadir Nuevo Baño",
        modalIssueTitle: "Reportar Problema",
        modalShareTitle: "Compartir Ubicación",
        qrInstruction: "Escanea este código QR para ver direcciones en tu teléfono."
    },
    fr: {
        heroTitle: "Trouvez les Toilettes les Plus Proches",
        heroSubtitle: "Ne vous souciez plus de trouver des toilettes propres dans un nouvel endroit.",
        findNearby: "Trouver des Toilettes",
        emergencyHero: "Urgence Proche",
        featMap: "Carte Interactive en Direct",
        featRatings: "Évaluations et Propreté",
        featAccess: "Filtres d'Accessibilité",
        emergencyBtn: "Urgence",
        filterFree: "Gratuit",
        filterPaid: "Payant",
        filterOpen: "Ouvert Maintenant",
        filterAccessible: "Accessible",
        filterRated: "4.0+ Étoiles",
        nearbyHeading: "Toilettes à Proximité",
        reportNewBtn: "Ajouter",
        backList: "Retour à la liste",
        backListFav: "Retour à la carte",
        cleanlinessLabel: "Propreté:",
        distanceLbl: "Distance",
        walkLbl: "Temps de Marche",
        btnNavigate: "Naviguer",
        btnShare: "Partager",
        btnReport: "Signaler Problème",
        facilitiesHdr: "Équipements Disponibles",
        reviewsHdr: "Avis et Évaluations",
        writeReview: "Écrire un Avis",
        savedHeading: "Toilettes Enregistrées",
        modalReviewTitle: "Soumettre un Avis",
        modalReportTitle: "Signaler / Ajouter des Toilettes",
        modalIssueTitle: "Signaler un Problème",
        modalShareTitle: "Partager l'Emplacement",
        qrInstruction: "Scannez ce code QR pour voir l'itinéraire sur votre téléphone."
    },
    hi: {
        heroTitle: "तुरंत निकटतम शौचालय खोजें",
        heroSubtitle: "नई जगह में स्वच्छ शौचालय खोजने की चिंता कभी न करें।",
        findNearby: "पास के शौचालय खोजें",
        emergencyHero: "आपातकालीन निकटतम",
        featMap: "लाइव इंटरेक्टिव मैप",
        featRatings: "रेटिंग और स्वच्छता",
        featAccess: "सुलभता फ़िल्टर",
        emergencyBtn: "आपातकाल",
        filterFree: "मुफ़्त",
        filterPaid: "सशुल्क",
        filterOpen: "अभी खुला है",
        filterAccessible: "सुलभ शौचालय",
        filterRated: "4.0+ स्टार",
        nearbyHeading: "पास के शौचालय",
        reportNewBtn: "नया जोड़ें",
        backList: "सूची पर वापस जाएं",
        backListFav: "मानचित्र पर वापस जाएं",
        cleanlinessLabel: "स्वच्छता:",
        distanceLbl: "दूरी",
        walkLbl: "पैदल चलने का समय",
        btnNavigate: "नेविगेट करें",
        btnShare: "साझा करें",
        btnReport: "समस्या रिपोर्ट करें",
        facilitiesHdr: "उपलब्ध सुविधाएं",
        reviewsHdr: "समीक्षाएं और रेटिंग",
        writeReview: "समीक्षा लिखें",
        savedHeading: "सहेजे गए शौचालय",
        modalReviewTitle: "समीक्षा सबमिट करें",
        modalReportTitle: "रिपोर्ट / नया शौचालय जोड़ें",
        modalIssueTitle: "समस्या रिपोर्ट करें",
        modalShareTitle: "शौचालय का स्थान साझा करें",
        qrInstruction: "अपने फोन पर दिशा-निर्देश देखने के लिए इस क्यूआर कोड को स्कैन करें।"
    }
};

// 2. Global State Variables
let map = null;
let userMarker = null;
let washroomMarkers = [];
let routeLine = null;

let state = {
    lang: localStorage.getItem('loo_lang') || 'en',
    theme: localStorage.getItem('loo_theme') || 'light',
    userCoords: { lat: 48.8566, lng: 2.3522 }, // Fallback to Paris
    washrooms: [],
    favorites: JSON.parse(localStorage.getItem('loo_favorites')) || [],
    activeFilters: new Set(),
    selectedWashroom: null
};

// Mock descriptions for randomized washroom generation
const mockNames = [
    "Premium Public Toilet", "City Mall Washroom", "Central Park Restroom",
    "Metro Station Toilet", "Clean Express Loo", "Public Toilet & Shower",
    "Library Ground Restroom", "Hygiene Hub Public Loo"
];

const mockAddresses = [
    "Near Main Plaza, City Centre", "Block B, Shopping District", "East Gate, Central Park",
    "Underpass Walkway, Metro Station", "22 High Street", "Library Road, Sector 4",
    "Near Food Street", "Fountain Square Corner"
];

// 3. Initialize App
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initLanguage();
    setupEventListeners();
});

// Theme Initialization
function initTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const themeBtn = document.getElementById("btn-dark-mode");
    if (state.theme === "dark") {
        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
}

// Language Initialization
function initLanguage() {
    updateUILabels();
}

function updateUILabels() {
    const dict = translations[state.lang];
    document.getElementById("txt-hero-title").innerText = dict.heroTitle;
    document.getElementById("txt-hero-subtitle").innerText = dict.heroSubtitle;
    document.getElementById("txt-find-nearby").innerText = dict.findNearby;
    document.getElementById("txt-emergency-hero").innerText = dict.emergencyHero;
    document.getElementById("txt-feat-map").innerText = dict.featMap;
    document.getElementById("txt-feat-ratings").innerText = dict.featRatings;
    document.getElementById("txt-feat-access").innerText = dict.featAccess;
    document.getElementById("txt-emergency-btn").innerText = dict.emergencyBtn;
    
    document.getElementById("txt-filter-free").innerText = dict.filterFree;
    document.getElementById("txt-filter-paid").innerText = dict.filterPaid;
    document.getElementById("txt-filter-open").innerText = dict.filterOpen;
    document.getElementById("txt-filter-accessible").innerText = dict.filterAccessible;
    document.getElementById("txt-filter-rated").innerText = dict.filterRated;
    
    document.getElementById("txt-nearby-heading").innerText = dict.nearbyHeading;
    document.getElementById("txt-report-new-btn").innerText = dict.reportNewBtn;
    document.getElementById("txt-back-list").innerText = dict.backList;
    document.getElementById("txt-back-list-fav").innerText = dict.backListFav;
    
    document.getElementById("txt-cleanliness-label").innerText = dict.cleanlinessLabel;
    document.getElementById("txt-distance-lbl").innerText = dict.distanceLbl;
    document.getElementById("txt-walk-lbl").innerText = dict.walkLbl;
    
    document.getElementById("txt-btn-navigate").innerText = dict.btnNavigate;
    document.getElementById("txt-btn-share").innerText = dict.btnShare;
    document.getElementById("txt-btn-report").innerText = dict.btnReport;
    
    document.getElementById("txt-facilities-hdr").innerText = dict.facilitiesHdr;
    document.getElementById("txt-reviews-hdr").innerText = dict.reviewsHdr;
    document.getElementById("txt-write-review").innerText = dict.writeReview;
    document.getElementById("txt-saved-heading").innerText = dict.savedHeading;
    
    document.getElementById("txt-modal-review-title").innerText = dict.modalReviewTitle;
    document.getElementById("txt-modal-report-title").innerText = dict.modalReportTitle;
    document.getElementById("txt-modal-issue-title").innerText = dict.modalIssueTitle;
    document.getElementById("txt-modal-share-title").innerText = dict.modalShareTitle;
    document.getElementById("txt-qr-instruction").innerText = dict.qrInstruction;
}

// Setup Event Listeners
function setupEventListeners() {
    // Hero Actions
    document.getElementById("btn-find-nearby").addEventListener("click", () => enterApp(false));
    document.getElementById("btn-quick-emergency-hero").addEventListener("click", () => enterApp(true));
    document.getElementById("hero-search-btn").addEventListener("click", () => {
        const query = document.getElementById("hero-search-input").value;
        enterApp(false, query);
    });
    document.getElementById("hero-search-input").addEventListener("keypress", (e) => {
        if (e.key === 'Enter') {
            const query = document.getElementById("hero-search-input").value;
            enterApp(false, query);
        }
    });

    // Theme Toggle
    document.getElementById("btn-dark-mode").addEventListener("click", toggleTheme);

    // Language Selector Toggle
    const langBtn = document.getElementById("btn-lang");
    const langDropdown = document.getElementById("lang-dropdown");
    langBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        langDropdown.classList.toggle("hidden");
    });
    
    // Choose Language
    langDropdown.querySelectorAll("button").forEach(btn => {
        btn.addEventListener("click", () => {
            state.lang = btn.dataset.lang;
            localStorage.setItem('loo_lang', state.lang);
            updateUILabels();
            langDropdown.classList.add("hidden");
            renderWashrooms();
        });
    });

    document.addEventListener("click", () => {
        langDropdown.classList.add("hidden");
    });

    // Home / Back to Hero trigger
    document.getElementById("logo-home-trigger").addEventListener("click", goBackHome);
    document.getElementById("btn-back-home").addEventListener("click", goBackHome);

    // Emergency Quick Button (App)
    document.getElementById("btn-emergency-quick").addEventListener("click", triggerEmergencyRoute);

    // Recenter map
    document.getElementById("btn-recenter").addEventListener("click", () => {
        if (map && state.userCoords) {
            map.setView([state.userCoords.lat, state.userCoords.lng], 15);
        }
    });

    // Favorites List Toggle
    const favBtn = document.getElementById("btn-favorites-toggle");
    favBtn.addEventListener("click", () => {
        showView("view-favorites");
        renderFavorites();
    });

    document.getElementById("btn-favorites-back").addEventListener("click", () => {
        showView("view-list");
    });
    
    // Back to list from detail
    document.getElementById("btn-detail-back").addEventListener("click", () => {
        showView("view-list");
        if (routeLine) {
            map.removeLayer(routeLine);
            routeLine = null;
        }
    });

    // Search Box Inside App
    const appSearchInput = document.getElementById("app-search-input");
    const clearSearchBtn = document.getElementById("btn-clear-search");
    appSearchInput.addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase();
        if (query) {
            clearSearchBtn.classList.remove("hidden");
        } else {
            clearSearchBtn.classList.add("hidden");
        }
        filterAndRenderWashrooms();
    });

    clearSearchBtn.addEventListener("click", () => {
        appSearchInput.value = "";
        clearSearchBtn.classList.add("hidden");
        filterAndRenderWashrooms();
    });

    // Filter Chips
    document.querySelectorAll(".filter-chip").forEach(chip => {
        chip.addEventListener("click", () => {
            const filterType = chip.dataset.filter;
            if (state.activeFilters.has(filterType)) {
                state.activeFilters.delete(filterType);
                chip.classList.remove("active");
            } else {
                state.activeFilters.add(filterType);
                chip.classList.add("active");
            }
            filterAndRenderWashrooms();
        });
    });

    // Add New Washroom (Report)
    document.getElementById("btn-report-new").addEventListener("click", () => {
        openModal("modal-report");
    });

    document.getElementById("form-report").addEventListener("submit", handleReportSubmit);

    // Add Review
    document.getElementById("btn-add-review").addEventListener("click", () => {
        if (state.selectedWashroom) {
            document.getElementById("review-washroom-id").value = state.selectedWashroom.id;
            resetStarInput();
            openModal("modal-review");
        }
    });
    
    // Star Input interactions
    const stars = document.querySelectorAll(".star-btn");
    stars.forEach(star => {
        star.addEventListener("click", () => {
            const val = parseInt(star.dataset.val);
            document.getElementById("input-rating-val").value = val;
            updateStarInput(val);
        });
    });

    document.getElementById("form-review").addEventListener("submit", handleReviewSubmit);

    // Report Washroom Issue (existing)
    document.getElementById("btn-report-issue").addEventListener("click", () => {
        if (state.selectedWashroom) {
            document.getElementById("issue-washroom-id").value = state.selectedWashroom.id;
            openModal("modal-issue");
        }
    });

    document.getElementById("form-issue").addEventListener("submit", handleIssueSubmit);

    // Navigate button
    document.getElementById("btn-navigate").addEventListener("click", () => {
        if (state.selectedWashroom) {
            showRouteTo(state.selectedWashroom);
        }
    });

    // Share & QR
    document.getElementById("btn-share").addEventListener("click", showShareModal);
    document.getElementById("btn-copy-url").addEventListener("click", copyShareUrl);
    document.getElementById("btn-share-whatsapp").addEventListener("click", shareToWhatsapp);
    document.getElementById("btn-share-friends").addEventListener("click", shareLocationWithFriends);

    // Static modals open links
    document.querySelectorAll(".open-modal-link").forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            openModal(link.dataset.modal);
        });
    });

    // Close Modals
    document.querySelectorAll(".close-modal-btn, [data-close]").forEach(el => {
        el.addEventListener("click", () => {
            const modalId = el.dataset.close || el.closest(".modal-backdrop").id;
            closeModal(modalId);
        });
    });

    // Toggle Detail Favorite
    document.getElementById("btn-fav-toggle-detail").addEventListener("click", toggleFavoriteDetail);
}

// Enter App View
function enterApp(emergencyMode = false, searchQuery = "") {
    document.getElementById("hero-section").classList.add("hidden");
    document.getElementById("main-app").classList.remove("hidden");
    
    // Trigger map load
    setTimeout(() => {
        initLeafletMap(emergencyMode, searchQuery);
    }, 100);
}

// Go Back Home (Landing Page)
function goBackHome() {
    document.getElementById("main-app").classList.add("hidden");
    document.getElementById("hero-section").classList.remove("hidden");
}

// Theme Switcher
function toggleTheme() {
    state.theme = state.theme === "light" ? "dark" : "light";
    localStorage.setItem('loo_theme', state.theme);
    initTheme();
}

// Modal handling
function openModal(id) {
    document.getElementById(id).classList.remove("hidden");
}

function closeModal(id) {
    document.getElementById(id).classList.add("hidden");
}

// Map Initialization
function initLeafletMap(emergencyMode = false, searchQuery = "") {
    if (map) return; // Map already loaded

    // Create map instance
    map = L.map('map', {
        zoomControl: true
    }).setView([state.userCoords.lat, state.userCoords.lng], 14);

    // Set map tiles (OpenStreetMap standard layer)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Request User Location
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                state.userCoords = {
                    lat: pos.coords.latitude,
                    lng: pos.coords.longitude
                };
                map.setView([state.userCoords.lat, state.userCoords.lng], 15);
                addUserMarker();
                generateMockWashrooms();
                
                if (searchQuery) {
                    performSearch(searchQuery);
                } else if (emergencyMode) {
                    triggerEmergencyRoute();
                }
            },
            (err) => {
                console.warn("Geolocation permission denied. Using fallback location.");
                addUserMarker();
                generateMockWashrooms();
                
                if (searchQuery) {
                    performSearch(searchQuery);
                }
            }
        );
    } else {
        addUserMarker();
        generateMockWashrooms();
    }
}

// User location marker
function addUserMarker() {
    if (userMarker) {
        map.removeLayer(userMarker);
    }
    
    const userIcon = L.divIcon({
        html: `<div class="user-pulse-icon"><i class="fa-solid fa-circle-dot"></i></div>`,
        className: 'custom-user-marker',
        iconSize: [24, 24],
        iconAnchor: [12, 12]
    });

    userMarker = L.marker([state.userCoords.lat, state.userCoords.lng], { icon: userIcon }).addTo(map);
    userMarker.bindPopup("<b>You are here</b>").openPopup();
}

// Custom markers stylesheet injected dynamically
const styleElement = document.createElement("style");
styleElement.innerHTML = `
    .custom-user-marker i {
        color: #1a73e8;
        font-size: 20px;
        text-shadow: 0 0 10px rgba(26,115,232,0.8);
    }
    .user-pulse-icon {
        animation: userPulse 2s infinite;
    }
    @keyframes userPulse {
        0% { transform: scale(1); opacity: 1; }
        50% { transform: scale(1.2); opacity: 0.7; }
        100% { transform: scale(1); opacity: 1; }
    }
    .toilet-marker-icon {
        background-color: var(--card-bg);
        border: 2px solid var(--primary-color);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: var(--box-shadow);
        color: var(--primary-color);
        font-size: 14px;
        font-weight: bold;
    }
    .toilet-marker-icon.closed {
        border-color: var(--text-light);
        color: var(--text-light);
        opacity: 0.7;
    }
    .toilet-marker-icon.free {
        border-color: var(--success-color);
        color: var(--success-color);
    }
`;
document.head.appendChild(styleElement);

// Generate mock washroom data around the user
function generateMockWashrooms() {
    const lat = state.userCoords.lat;
    const lng = state.userCoords.lng;
    
    // Check if there are local storage data first
    let localData = localStorage.getItem("loo_washrooms_db");
    if (localData) {
        state.washrooms = JSON.parse(localData);
        // Recalculate distances relative to current user coords
        state.washrooms.forEach(w => {
            w.distance = calculateDistance(lat, lng, w.lat, w.lng);
            w.walkTime = Math.round(w.distance / 80); // ~80 meters per minute walking speed
        });
    } else {
        const tempWashrooms = [];
        for (let i = 0; i < 8; i++) {
            // Generate offset coords within ~1.2km
            const dLat = (Math.random() - 0.5) * 0.015;
            const dLng = (Math.random() - 0.5) * 0.015;
            const wLat = lat + dLat;
            const wLng = lng + dLng;
            
            const dist = calculateDistance(lat, lng, wLat, wLng);
            const isFree = Math.random() > 0.4;
            const isOpen = Math.random() > 0.2;
            const rating = (3.5 + Math.random() * 1.5).toFixed(1);
            
            tempWashrooms.push({
                id: "w-" + i,
                name: mockNames[i % mockNames.length],
                address: mockAddresses[i % mockAddresses.length],
                lat: wLat,
                lng: wLng,
                distance: dist,
                walkTime: Math.round(dist / 80),
                isFree: isFree,
                isOpen: isOpen,
                rating: rating,
                ratingCount: Math.floor(5 + Math.random() * 30),
                cleanliness: ["Excellent", "Good", "Average"][i % 3],
                facilities: {
                    wheelchair: Math.random() > 0.4,
                    baby: Math.random() > 0.6,
                    water: Math.random() > 0.5,
                    male: true,
                    female: true,
                    unisex: Math.random() > 0.3
                },
                reviews: [
                    { reviewer: "Alex M.", rating: 5, date: "2026-07-01", text: "Clean and quick access, very friendly custodian." },
                    { reviewer: "Sarah T.", rating: 4, date: "2026-06-28", text: "Free to enter, wheelchair ramp was helpful." }
                ]
            });
        }
        
        // Sort by distance
        tempWashrooms.sort((a, b) => a.distance - b.distance);
        state.washrooms = tempWashrooms;
        saveToLocalStorageDB();
    }
    
    updateFavoritesBadge();
    filterAndRenderWashrooms();
}

function saveToLocalStorageDB() {
    localStorage.setItem("loo_washrooms_db", JSON.stringify(state.washrooms));
}

// Distance Calculation (Haversine formula in meters)
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371e3; // metres
    const φ1 = lat1 * Math.PI/180;
    const φ2 = lat2 * Math.PI/180;
    const Δφ = (lat2-lat1) * Math.PI/180;
    const Δλ = (lon2-lon1) * Math.PI/180;

    const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
            Math.cos(φ1) * Math.cos(φ2) *
            Math.sin(Δλ/2) * Math.sin(Δλ/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

    return Math.round(R * c); // in metres
}

// Render markers on Leaflet map
function renderMapMarkers(filteredWashrooms) {
    // Clear old markers
    washroomMarkers.forEach(m => map.removeLayer(m));
    washroomMarkers = [];

    filteredWashrooms.forEach(w => {
        let className = "toilet-marker-icon";
        if (!w.isOpen) className += " closed";
        if (w.isFree) className += " free";

        const markerIcon = L.divIcon({
            html: `<i class="fa-solid fa-restroom"></i>`,
            className: className,
            iconSize: [32, 32],
            iconAnchor: [16, 16]
        });

        const marker = L.marker([w.lat, w.lng], { icon: markerIcon }).addTo(map);
        
        marker.bindPopup(`
            <div style="font-family: var(--font-family);">
                <h4 style="margin: 0 0 5px 0;">${w.name}</h4>
                <p style="margin: 0 0 5px 0; font-size: 11px; color: #555;">${w.address}</p>
                <div style="display: flex; gap: 5px;">
                    <span style="background: ${w.isFree ? '#e6f4ea' : '#fef7e0'}; color: ${w.isFree ? '#1e8e3e' : '#b06000'}; font-size: 10px; font-weight: 700; padding: 2px 5px; border-radius: 4px;">
                        ${w.isFree ? 'Free' : 'Paid'}
                    </span>
                    <span style="font-size: 10px; font-weight: 700;">★ ${w.rating}</span>
                </div>
            </div>
        `);

        marker.on('click', () => {
            selectWashroom(w);
        });

        washroomMarkers.push(marker);
    });
}

// Filter and Render Washrooms
function filterAndRenderWashrooms() {
    const searchVal = document.getElementById("app-search-input").value.toLowerCase();
    
    const filtered = state.washrooms.filter(w => {
        // Search query check
        const matchSearch = w.name.toLowerCase().includes(searchVal) || w.address.toLowerCase().includes(searchVal);
        if (!matchSearch) return false;

        // Active filters check
        if (state.activeFilters.has("free") && !w.isFree) return false;
        if (state.activeFilters.has("paid") && w.isFree) return false;
        if (state.activeFilters.has("open") && !w.isOpen) return false;
        if (state.activeFilters.has("accessible") && !w.facilities.wheelchair) return false;
        if (state.activeFilters.has("rated") && parseFloat(w.rating) < 4.0) return false;

        return true;
    });

    renderMapMarkers(filtered);
    renderList(filtered);
}

// Render Sidebar List
function renderList(list) {
    const container = document.getElementById("washroom-list-container");
    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = `<p style="text-align: center; color: var(--text-light); padding: 20px;">No washrooms found matching the criteria.</p>`;
        return;
    }

    list.forEach(w => {
        const card = document.createElement("div");
        card.className = "washroom-card";
        card.innerHTML = `
            <div class="washroom-card-header">
                <div class="washroom-card-title">${w.name}</div>
                <div class="washroom-card-rating">
                    <i class="fa-solid fa-star"></i>
                    <span>${w.rating}</span>
                </div>
            </div>
            <div class="washroom-card-address">${w.address}</div>
            <div class="washroom-card-meta">
                <span class="badge ${w.isFree ? 'badge-free' : 'badge-paid'}">${w.isFree ? 'Free' : 'Paid'}</span>
                <span class="badge ${w.isOpen ? 'badge-open' : 'badge-closed'}">${w.isOpen ? 'Open' : 'Closed'}</span>
                <span class="washroom-card-distance"><i class="fa-solid fa-person-walking"></i> ${w.distance} m (${w.walkTime} min)</span>
            </div>
        `;

        card.addEventListener("click", () => {
            selectWashroom(w);
            map.setView([w.lat, w.lng], 16);
        });

        container.appendChild(card);
    });
}

// Select a Washroom and view details
function selectWashroom(w) {
    state.selectedWashroom = w;
    showView("view-detail");

    // Title & Core Details
    document.getElementById("detail-name").innerText = w.name;
    document.getElementById("detail-address-text").innerText = w.address;
    document.getElementById("detail-rating").innerText = w.rating;
    document.getElementById("detail-rating-count").innerText = w.ratingCount;
    document.getElementById("detail-distance").innerText = `${w.distance} m`;
    document.getElementById("detail-time").innerText = `${w.walkTime} min`;

    // Status Badge
    const statusBadge = document.getElementById("detail-status");
    statusBadge.innerText = w.isOpen ? "Open" : "Closed";
    statusBadge.className = w.isOpen ? "stat-badge status-open" : "stat-badge status-closed";

    // Price Badge
    const priceBadge = document.getElementById("detail-price");
    priceBadge.innerText = w.isFree ? "Free" : "Paid";
    priceBadge.className = w.isFree ? "stat-badge price-free" : "stat-badge price-paid";

    // Cleanliness
    const cleanBadge = document.getElementById("detail-cleanliness");
    cleanBadge.innerText = w.cleanliness;
    cleanBadge.className = `clean-level clean-${w.cleanliness.toLowerCase()}`;

    // Amenities
    const amenitiesContainer = document.getElementById("detail-amenities");
    amenitiesContainer.innerHTML = "";
    
    const facilitiesMap = [
        { key: 'wheelchair', icon: 'fa-wheelchair', label: 'Wheelchair Access' },
        { key: 'baby', icon: 'fa-baby-carriage', label: 'Baby Changing' },
        { key: 'water', icon: 'fa-glass-water', label: 'Drinking Water' },
        { key: 'male', icon: 'fa-mars', label: 'Male' },
        { key: 'female', icon: 'fa-venus', label: 'Female' },
        { key: 'unisex', icon: 'fa-transgender', label: 'Unisex' }
    ];

    facilitiesMap.forEach(f => {
        const item = document.createElement("div");
        const available = w.facilities[f.key];
        item.className = `amenity-item ${available ? '' : 'missing'}`;
        item.innerHTML = `<i class="fa-solid ${f.icon}"></i> ${f.label}`;
        amenitiesContainer.appendChild(item);
    });

    // Reviews list
    const reviewsList = document.getElementById("detail-reviews-list");
    reviewsList.innerHTML = "";
    w.reviews.forEach(r => {
        const rev = document.createElement("div");
        rev.className = "review-item";
        rev.innerHTML = `
            <div class="review-item-header">
                <span>${r.reviewer}</span>
                <span class="review-item-rating">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</span>
            </div>
            <div class="review-item-text">${r.text}</div>
        `;
        reviewsList.appendChild(rev);
    });

    // Favorite heart state
    const isFav = state.favorites.includes(w.id);
    const favIcon = document.querySelector("#btn-fav-toggle-detail i");
    if (isFav) {
        favIcon.className = "fa-solid fa-heart";
        document.getElementById("btn-fav-toggle-detail").classList.add("active");
    } else {
        favIcon.className = "fa-regular fa-heart";
        document.getElementById("btn-fav-toggle-detail").classList.remove("active");
    }

    // Dynamic Image background helper
    const detailImg = document.getElementById("detail-image");
    detailImg.innerHTML = `<i class="fa-solid fa-restroom"></i>`;
    detailImg.style.background = `linear-gradient(135deg, ${w.isFree ? '#1e8e3e' : '#1a73e8'} 0%, #1557b0 100%)`;

    // Draw routing line automatically on selection
    showRouteTo(w);
}

// Show route line on Leaflet map
function showRouteTo(w) {
    if (routeLine) {
        map.removeLayer(routeLine);
    }

    // Create a simple path line from user coords to washroom coords
    // Using a dashed design representing directions path
    const points = [
        [state.userCoords.lat, state.userCoords.lng],
        [w.lat, w.lng]
    ];

    routeLine = L.polyline(points, {
        color: '#1a73e8',
        weight: 4,
        opacity: 0.8,
        dashArray: '8, 8',
        lineJoin: 'round'
    }).addTo(map);

    // Zoom map to fit route bounds
    map.fitBounds(routeLine.getBounds(), { padding: [50, 50] });
}

// Trigger Emergency Quick Route
function triggerEmergencyRoute() {
    // Find closest open washroom
    const openWashrooms = state.washrooms.filter(w => w.isOpen);
    if (openWashrooms.length > 0) {
        // Already sorted by distance in mock generator, so pick index 0
        const emergencyChoice = openWashrooms[0];
        selectWashroom(emergencyChoice);
        map.setView([emergencyChoice.lat, emergencyChoice.lng], 16);
    } else {
        alert("No open washrooms nearby at the moment!");
    }
}

// Toggle Favorites
function toggleFavoriteDetail() {
    if (!state.selectedWashroom) return;
    const wId = state.selectedWashroom.id;
    const index = state.favorites.indexOf(wId);

    if (index > -1) {
        state.favorites.splice(index, 1);
    } else {
        state.favorites.push(wId);
    }

    localStorage.setItem("loo_favorites", JSON.stringify(state.favorites));
    updateFavoritesBadge();
    
    // Toggle class
    selectWashroom(state.selectedWashroom);
}

function updateFavoritesBadge() {
    const badge = document.getElementById("fav-badge-count");
    if (state.favorites.length > 0) {
        badge.innerText = state.favorites.length;
        badge.classList.remove("hidden");
    } else {
        badge.classList.add("hidden");
    }
}

function renderFavorites() {
    const container = document.getElementById("favorites-list-container");
    container.innerHTML = "";

    const favWashrooms = state.washrooms.filter(w => state.favorites.includes(w.id));

    if (favWashrooms.length === 0) {
        container.innerHTML = `<p style="text-align: center; color: var(--text-light); padding: 20px;">You haven't saved any washrooms yet.</p>`;
        return;
    }

    favWashrooms.forEach(w => {
        const card = document.createElement("div");
        card.className = "washroom-card";
        card.innerHTML = `
            <div class="washroom-card-header">
                <div class="washroom-card-title">${w.name}</div>
                <div class="washroom-card-rating">
                    <i class="fa-solid fa-star"></i>
                    <span>${w.rating}</span>
                </div>
            </div>
            <div class="washroom-card-address">${w.address}</div>
            <div class="washroom-card-meta">
                <span class="badge ${w.isFree ? 'badge-free' : 'badge-paid'}">${w.isFree ? 'Free' : 'Paid'}</span>
                <span class="badge ${w.isOpen ? 'badge-open' : 'badge-closed'}">${w.isOpen ? 'Open' : 'Closed'}</span>
                <span class="washroom-card-distance"><i class="fa-solid fa-person-walking"></i> ${w.distance} m</span>
            </div>
        `;

        card.addEventListener("click", () => {
            selectWashroom(w);
            map.setView([w.lat, w.lng], 16);
        });

        container.appendChild(card);
    });
}

// Navigation UI Helper
function showView(viewId) {
    document.querySelectorAll(".sidebar-view").forEach(v => v.classList.add("hidden"));
    document.getElementById(viewId).classList.remove("hidden");
}

// Add Review Handler
function resetStarInput() {
    document.getElementById("input-rating-val").value = "";
    document.querySelectorAll(".star-btn").forEach(s => s.className = "fa-star fa-regular star-btn");
}

function updateStarInput(rating) {
    document.querySelectorAll(".star-btn").forEach(s => {
        const val = parseInt(s.dataset.val);
        if (val <= rating) {
            s.className = "fa-star fa-solid star-btn active";
        } else {
            s.className = "fa-star fa-regular star-btn";
        }
    });
}

function handleReviewSubmit(e) {
    e.preventDefault();
    const wId = document.getElementById("review-washroom-id").value;
    const ratingVal = parseInt(document.getElementById("input-rating-val").value);
    const cleanliness = document.getElementById("input-cleanliness").value;
    const comment = document.getElementById("input-comment").value;

    if (!ratingVal) {
        alert("Please select a star rating!");
        return;
    }

    const washroomIndex = state.washrooms.findIndex(w => w.id === wId);
    if (washroomIndex > -1) {
        const w = state.washrooms[washroomIndex];
        
        // Add new review
        w.reviews.unshift({
            reviewer: "You",
            rating: ratingVal,
            date: new Date().toISOString().split('T')[0],
            text: comment
        });

        // Recalculate Rating Average
        const totalRating = w.reviews.reduce((acc, curr) => acc + curr.rating, 0);
        w.rating = (totalRating / w.reviews.length).toFixed(1);
        w.ratingCount = w.reviews.length;
        w.cleanliness = cleanliness;

        // Save
        saveToLocalStorageDB();
        
        // Update View
        selectWashroom(w);
        filterAndRenderWashrooms();
        
        closeModal("modal-review");
        
        // Clear fields
        document.getElementById("input-comment").value = "";
    }
}

// Add New Washroom Handler (Report)
function handleReportSubmit(e) {
    e.preventDefault();
    
    // Set near current map center
    const center = map.getCenter();
    const name = document.getElementById("report-name").value;
    const priceType = document.getElementById("report-price-type").value;
    
    const newWashroom = {
        id: "w-reported-" + Date.now(),
        name: name,
        address: "Community Reported Location",
        lat: center.lat,
        lng: center.lng,
        distance: calculateDistance(state.userCoords.lat, state.userCoords.lng, center.lat, center.lng),
        walkTime: Math.round(calculateDistance(state.userCoords.lat, state.userCoords.lng, center.lat, center.lng) / 80),
        isFree: priceType === "Free",
        isOpen: true,
        rating: "5.0",
        ratingCount: 1,
        cleanliness: "Excellent",
        facilities: {
            wheelchair: document.getElementById("facility-wheelchair").checked,
            baby: document.getElementById("facility-baby").checked,
            water: document.getElementById("facility-water").checked,
            male: document.getElementById("facility-male").checked,
            female: document.getElementById("facility-female").checked,
            unisex: document.getElementById("facility-unisex").checked
        },
        reviews: [
            { reviewer: "System", rating: 5, date: new Date().toISOString().split('T')[0], text: "Washroom added by user report." }
        ]
    };

    state.washrooms.unshift(newWashroom);
    saveToLocalStorageDB();
    
    filterAndRenderWashrooms();
    closeModal("modal-report");

    // Clear form
    document.getElementById("report-name").value = "";
    document.getElementById("facility-wheelchair").checked = false;
    document.getElementById("facility-baby").checked = false;
    document.getElementById("facility-water").checked = false;

    // View the new washroom details
    selectWashroom(newWashroom);
}

// Issue Submit Handler
function handleIssueSubmit(e) {
    e.preventDefault();
    const wId = document.getElementById("issue-washroom-id").value;
    const type = document.getElementById("input-issue-type").value;
    const desc = document.getElementById("input-issue-desc").value;

    // If marked closed, update state of washroom in local DB
    if (type === "Closed") {
        const wIndex = state.washrooms.findIndex(w => w.id === wId);
        if (wIndex > -1) {
            state.washrooms[wIndex].isOpen = false;
            saveToLocalStorageDB();
            filterAndRenderWashrooms();
            if (state.selectedWashroom && state.selectedWashroom.id === wId) {
                selectWashroom(state.washrooms[wIndex]);
            }
        }
    }

    alert(`Thank you for report! Issue '${type}' has been submitted for review.`);
    document.getElementById("input-issue-desc").value = "";
    closeModal("modal-issue");
}

// Search address/landmarks logic (Simulated)
function performSearch(query) {
    const q = query.toLowerCase();
    
    // Check if we match city centers / landmark names
    if (q.includes("paris") || q.includes("eiffel")) {
        state.userCoords = { lat: 48.8566, lng: 2.3522 };
    } else if (q.includes("new york") || q.includes("manhattan") || q.includes("times square")) {
        state.userCoords = { lat: 40.7580, lng: -73.9855 };
    } else if (q.includes("london") || q.includes("big ben")) {
        state.userCoords = { lat: 51.5074, lng: -0.1278 };
    } else if (q.includes("tokyo") || q.includes("shibuya")) {
        state.userCoords = { lat: 35.6580, lng: 139.7016 };
    } else {
        // Fallback to shift current position slightly to simulate search result centering
        state.userCoords.lat += (Math.random() - 0.5) * 0.05;
        state.userCoords.lng += (Math.random() - 0.5) * 0.05;
    }

    // Recenter map, recreate mock locations around new search center
    map.setView([state.userCoords.lat, state.userCoords.lng], 15);
    addUserMarker();
    
    // Force regeneration to center around query
    localStorage.removeItem("loo_washrooms_db");
    generateMockWashrooms();
}

// Share Modal & URL builders
function showShareModal() {
    if (!state.selectedWashroom) return;
    
    const w = state.selectedWashroom;
    const shareUrl = `${window.location.origin}${window.location.pathname}?lat=${w.lat}&lng=${w.lng}&name=${encodeURIComponent(w.name)}`;
    
    document.getElementById("share-url-input").value = shareUrl;
    
    // QR Code API Integration (using free public qr code generator api)
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(shareUrl)}`;
    document.getElementById("qr-code-img").src = qrUrl;

    openModal("modal-share");
}

function copyShareUrl() {
    const copyText = document.getElementById("share-url-input");
    copyText.select();
    copyText.setSelectionRange(0, 99999);
    navigator.clipboard.writeText(copyText.value)
        .then(() => alert("URL copied to clipboard!"))
        .catch(() => alert("Failed to copy URL."));
}

function shareToWhatsapp() {
    if (!state.selectedWashroom) return;
    const w = state.selectedWashroom;
    const shareUrl = document.getElementById("share-url-input").value;
    const text = `Hey! Need a restroom? Check out this clean/accessible one: ${w.name} at ${shareUrl}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, "_blank");
}

function shareLocationWithFriends() {
    if (navigator.share) {
        navigator.share({
            title: 'Washroom Location',
            text: `Restroom details: ${state.selectedWashroom.name}`,
            url: document.getElementById("share-url-input").value,
        })
        .then(() => console.log('Successful share'))
        .catch((error) => console.log('Error sharing', error));
    } else {
        alert("Web Share API not supported on this browser. Copy the URL instead!");
    }
}
