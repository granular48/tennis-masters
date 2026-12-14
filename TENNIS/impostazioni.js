        // Funzione per gestire il toggle dell'audio
        function toggleAudio() {
            var txt = document.getElementById("audio").textContent;
            var volumeSlider = document.getElementById("volumeSlider");
            if (txt === "volume_off") {
                txt = "volume_up";
                volumeSlider.style.display = "inline-block"; // Mostra il range quando l'audio è attivato
            } else {
                txt = "volume_off";
                volumeSlider.style.display = "none"; // Nascondi il range quando l'audio è disattivato
                setAudio(); // Imposta il valore del range a 1 quando è nascosto
            }
            document.getElementById("audio").textContent = txt;
        }

        // Funzione per gestire il toggle degli effetti sonori
        function toggleSoundEffects() {
            var txt = document.getElementById("audioEffects").textContent;
            var effectsSlider = document.getElementById("effectsSlider");
            if(txt == "volume_off"){
                txt = "volume_up";
                effectsSlider.style.display = "inline-block"; // Mostra il range quando gli effetti sonori sono attivati
            } else {
                txt = "volume_off";
                effectsSlider.style.display = "none"; // Nascondi il range quando gli effetti sonori sono disattivati
                setEffects();
            }
            document.getElementById("audioEffects").textContent = txt;
        }

        // Funzione per impostare l'audio
        function setAudio() {
            var volumeSlider = document.getElementById("volumeSlider");
            if (volumeSlider.style.display === "none") {
                volumeSlider.value = 0; // Imposta il valore del range a 1 quando è nascosto
            }
        }

        // Funzione per impostare gli effetti sonori
        function setEffects() {
            var effectsSlider = document.getElementById("effectsSlider");
            if (effectsSlider.style.display === "none") {
                effectsSlider.value = 0; // Imposta il valore del range a 1 quando è nascosto
            }
        }

        // Funzione per cambiare la lingua e salvare la preferenza nello storage locale
        function changeLanguage() {
            var selectedLanguage = document.getElementById("languageSelect").value;
            localStorage.setItem("linguaPreferita", selectedLanguage);
            translatePage(selectedLanguage);
        }

        // Funzione per tradurre la pagina in base alla lingua selezionata
        function translatePage(language) {
            var translations = {
                "italiano": {
                    "Impostazioni": "Impostazioni",
                    "Audio": "Audio",
                    "Effetti Sonori": "Effetti Sonori",
                    "Tema": "Tema",
                    "Seleziona Lingua": "Seleziona Lingua",
                    //"Home": "Home",
                    "Italiano": "Italiano",
                    "Inglese": "Inglese",
                    "Tedesco": "Tedesco",
                    "Francese": "Francese"
                    // Aggiungi altre traduzioni se necessario
                },
                "inglese": {
                    "Impostazioni": "Settings",
                    "Audio": "Audio",
                    "Effetti Sonori": "Sound Effects",
                    "Tema": "Theme",
                    "Seleziona Lingua": "Select Language",
                    //"Home": "Home",
                    "Italiano": "Italian",
                    "Inglese": "English",
                    "Tedesco": "German",
                    "Francese": "French"
                    // Aggiungi altre traduzioni se necessario
                },
                "tedesco": {
                    "Impostazioni": "Einstellungen",
                    "Audio": "Audio",
                    "Effetti Sonori": "Soundeffekte",
                    "Tema": "Thema",
                    "Seleziona Lingua": "Sprache auswählen",
                    //"Home": "Startseite",
                    "Italiano": "Italienisch",
                    "Inglese": "Englisch",
                    "Tedesco": "Deutsch",
                    "Francese": "Französisch"
                    // Aggiungi altre traduzioni se necessario
                },
                "francese": {
                    "Impostazioni": "Paramètres",
                    "Audio": "Audio",
                    "Effetti Sonori": "Effets sonores",
                    "Tema": "Thème",
                    "Seleziona Lingua": "Choisissez la langue",
                    //"Home": "Accueil",
                    "Italiano": "Italien",
                    "Inglese": "Anglais",
                    "Tedesco": "Allemand",
                    "Francese": "Français"
                    // Aggiungi altre traduzioni se necessario
                }
            };
            // Vado a selezionate tutti gli elementi che presentano un elemento da tradurre presente nel dizionario, andando a vedere se è presente l'attributo data-translate
            var elementsToTranslate = document.querySelectorAll('[data-translate]');
            // Vado ad effettuare le traduzioni scambiando con le traduzioni nei dizionari
            elementsToTranslate.forEach(function(element) {
                var key = element.getAttribute('data-translate');
                if (translations[language] && translations[language][key]) {
                    element.textContent = translations[language][key];
                }
            });
        }

        // Funzione per creare un cookie
        function setCookie(name, value, days) {
            var expires = "";
            if (days) {
                var date = new Date();
                date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
                expires = "; expires=" + date.toUTCString();
            }
        document.cookie = name + "=" + (value || "") + expires + "; path=/";
        }

        // Funzione per ottenere un cookie
        function getCookie(name) {
            var nameEQ = name + "=";
            var ca = document.cookie.split(';');
            for (var i = 0; i < ca.length; i++) {
                var c = ca[i];
                while (c.charAt(0) == ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
            }
            return null;
        }

        var theme;

        // Funzione per cambiare il tema della pagina e memorizzare lo stato della checkbox nel cookie
        function cambiaTema() {
            var themeToggle = document.getElementById("themeToggle");
            theme = themeToggle.checked ? "dark" : "light";
            setCookie("temaPreferito", theme, 30); // Imposto il cookie per 30 giorni
    
        // Applico il tema
        if (theme === "dark") {
            document.body.classList.add("dark-theme");
        } else {
            document.body.classList.remove("dark-theme");
        }
        }

        // Carica la lingua dallo storage locale e traduco la pagina
        window.onload = function() {
            var selectedLanguage = localStorage.getItem('linguaPreferita') || 'inglese';
            document.getElementById('languageSelect').value = selectedLanguage; // Imposta la lingua selezionata nella dropdown list
            translatePage(selectedLanguage);
            // Carica lo stato del tema salvato nel cookie e applico la checkbox di conseguenza
            var temaPreferito = getCookie("temaPreferito");
            if (temaPreferito) {
                document.getElementById("themeToggle").checked = temaPreferito === "dark";
                // Applica il tema
                if (temaPreferito === "dark") {
                    document.body.classList.add("dark-theme");
                } else {
                    document.body.classList.remove("dark-theme");
                }
            }
        };

        document.getElementById('homebtn').addEventListener("click", function(){
            let txtAudio = document.getElementById("audio").textContent;
            let txtEffects = document.getElementById("audioEffects").textContent;
            if(txtAudio == "volume_off")   document.getElementById('volumeSlider').value = 0
            if(txtEffects == "volume_off") document.getElementById('effectsSlider').value = 0;
            let audioData = [Number(document.getElementById('volumeSlider').value)/100, Number(document.getElementById('effectsSlider').value)/100];
            console.table(audioData)
            localStorage.setItem('audioData', audioData);

            localStorage.setItem('theme', theme);
        })