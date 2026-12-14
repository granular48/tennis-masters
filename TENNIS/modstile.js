let slideIndex = 0;
let slideIndex2 = 0;
let slideIndex3 = 0;
const slides = document.querySelectorAll('.slides .slide');
const slides2 = document.querySelectorAll('.slides2 .slide2');
const slides3 = document.querySelectorAll('.slides3 .slide3');

var numCampo = 1, numSkinUp = 1, numSkinDown = 1;

function showSlide(index, slides) {
    slides.forEach((slide) => {
        slide.style.display = 'none';
    });
    slides[index].style.display = 'block';
}


window.nextSlide = function nextSlide() {
    slideIndex++;
    numSkinUp++;
    if (slideIndex >= slides.length) {
        slideIndex = 0;
        numSkinUp = 1;
    }
    showSlide(slideIndex, slides);
    console.log(numSkinUp);
    console.log(numSkinDown);
    console.log(numCampo);
}

window.prevSlide = function prevSlide() {
    slideIndex--;
    numSkinUp--;
    if (slideIndex < 0) {
        slideIndex = slides.length - 1;
        numSkinUp = slides.length - 1;
    }
    showSlide(slideIndex, slides);
    console.log(numSkinUp);
    console.log(numSkinDown);
    console.log(numCampo);
}

window.nextSlide2 = function nextSlide2() {
slideIndex2++;
numSkinDown++;
if (slideIndex2 >= slides2.length) {
    numSkinDown = 1;
    slideIndex2 = 0;
}
showSlide(slideIndex2, slides2);
console.log(numSkinUp);
    console.log(numSkinDown);
    console.log(numCampo);
}

window.prevSlide2 = function prevSlide2() {
slideIndex2--;
numSkinDown--;
if (slideIndex2 < 0) {
    slideIndex2 = slides2.length - 1;
    numSkinDown = slides2.length-1;
}
showSlide(slideIndex2, slides2);
console.log(numSkinUp);
    console.log(numSkinDown);
    console.log(numCampo);
}

window.nextSlide3 = function nextSlide3() {
    slideIndex3++;
    numCampo++;
    if (slideIndex3 >= slides3.length) {
        slideIndex3 = 0;
        numCampo = 1;
    }
    showSlide(slideIndex3, slides3);
    console.log(numSkinUp);
    console.log(numSkinDown);
    console.log(numCampo);
}

window.prevSlide3 = function prevSlide3() {
    slideIndex3--;
    numCampo--;
    if (slideIndex3 < 0) {
        slideIndex3 = slides3.length - 1;
        numCampo = slides3.length;
    }
    showSlide(slideIndex3, slides3);
    console.log(numSkinUp);
    console.log(numSkinDown);
    console.log(numCampo);
}


window.confirmSelection = function confirmSelection() {
    let data = numSkinUp + '|' + numSkinDown + '|' + numCampo;
    localStorage.setItem('data', data);

    let names = (document.getElementById("player1").value + "|" + document.getElementById("player2").value);
    localStorage.setItem('names', names);

    window.location.href = "home.html";
}

// Funzione per tradurre la pagina in base alla lingua salvata nello storage locale
window.traduciPagina = function traduciPagina() {
var selectedLanguage = localStorage.getItem('linguaPreferita') || 'inglese'; // Utilizza l'inglese come lingua predefinita se non c'è alcuna lingua selezionata

var translations = {
    "italiano": {
        "Modifica lo stile": "Modifica lo stile",
        "Conferma selezione": "Conferma selezione"
        // Aggiungi le traduzioni italiane qui
    },
    "inglese": {
        "Modifica lo stile": "Edit Style",
        "Conferma selezione": "Confirm Selection"
        // Aggiungi le traduzioni inglesi qui
    },
    "tedesco": {
        "Modifica lo stile": "Stil bearbeiten",
        "Conferma selezione": "Auswahl bestätigen"
        // Aggiungi le traduzioni tedesche qui
    },
    "francese": {
        "Modifica lo stile": "Modifier le style",
        "Conferma selezione": "Confirmer la sélection"
        // Aggiungi le traduzioni francesi qui
    }
};

var elementsToTranslate = document.querySelectorAll('[data-translate]');
elementsToTranslate.forEach(function(element) {
    var key = element.getAttribute('data-translate');
    if (translations[selectedLanguage] && translations[selectedLanguage][key]) {
        element.textContent = translations[selectedLanguage][key];
    }
});
}

// Funzione per ottenere il valore di un cookie
window.getCookie = function getCookie(name) {
var nameEQ = name + "=";
var ca = document.cookie.split(';');
for (var i = 0; i < ca.length; i++) {
var c = ca[i];
while (c.charAt(0) == ' ') c = c.substring(1, c.length);
if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
}
return null;
}

// Funzione per applicare il tema in base al valore del cookie
window.applicaTema = function applicaTema() {
var temaPreferito = getCookie("temaPreferito");
if (temaPreferito === "dark") {
document.body.classList.add("dark-theme");
} else {
document.body.classList.remove("dark-theme");
}
}

// Esegui le operazioni all'avvio della pagina
window.onload = function() {
traduciPagina(); // Traduci la pagina
applicaTema(); // Applico il tema
};

window.addEventListener('load', () => {
    try {
        let data = localStorage.getItem('data');
        const dataArray = data.split("|");
        console.log(dataArray);
        // let slideIndex = dataArray[0];
        // let slideIndex2 = dataArray[1];
        // let slideIndex3 = dataArray[2];
        // showSlide(slideIndex, slides);
        // showSlide(slideIndex2, slides2);
        // showSlide(slideIndex3, slides3);
    } catch (error) {
        
    }
  });

  
  