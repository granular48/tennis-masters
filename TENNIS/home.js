        document.getElementById("btnplay").addEventListener("mousedown", function(){
        document.getElementById("imgplay").src = "home/buttons/play_pressed.png"
        })  

        document.getElementById("btnplay").addEventListener("mouseup", function(){
            document.getElementById("imgplay").src = "home/buttons/play.png"
            setTimeout(() => {
                window.location.href = "game.php";
            }, 200);
        })      
        
        // Funzione per aprire la pagina delle impostazioni
        function apriPaginaImpostazioni() {
            window.location.href = "impostazioni.html";
        }

        // Funzione per aprire la pagina di modifica dello stile del giocatore
        function apriPaginaStili(){
            window.location.href = "modstile.html";
        }

        // Funzione per tradurre la pagina in base alla lingua salvata nello storage locale
        function traduciPagina() {
            var selectedLanguage = localStorage.getItem('linguaPreferita') || 'inglese'; // Se non c'è alcuna lingua selezionata, utilizza l'inglese come default
            
            // Imposoto le varie traduzioni
            var translations = {
                "italiano": {
                    "Gioca": "Gioca",
                    "Modalità di Gioco": "Modalità di Gioco",
                    "Modifica Stile": "Modifica Stile"
                    // Aggiungi altre traduzioni se necessario
                },
                "inglese": {
                    "Gioca": "Play",
                    "Modalità di Gioco": "Game Modes",
                    "Modifica Stile": "Edit Style"
                    // Aggiungi altre traduzioni se necessario
                },
                "tedesco": {
                    "Gioca": "Spielen",
                    "Modalità di Gioco": "Spielmodi",
                    "Modifica Stile": "Stil Bearbeiten"
                    // Aggiungi altre traduzioni se necessario
                },
                "francese": {
                    "Gioca": "Jouer",
                    "Modalità di Gioco": "Modes de jeu",
                    "Modifica Stile": "Modifier le Style"
                    // Aggiungi altre traduzioni se necessario
                }
            };
            // Vado a selezionate tutti gli elementi che presentano un elemento da tradurre presente nel dizionario, andando a vedere se è presente l'attributo data-translate
            var elementsToTranslate = document.querySelectorAll('[data-translate]');
            // Vado ad effettuare le traduzioni scambiando con le traduzioni nei dizionari
            elementsToTranslate.forEach(function(element) {
                var key = element.getAttribute('data-translate');
                if (translations[selectedLanguage] && translations[selectedLanguage][key]) {
                    element.textContent = translations[selectedLanguage][key];
                }
            });
        }

        // Funzione per ottenere il valore di un cookie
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

        // Funzione per applicare il tema in base al valore del cookie
        function applicaTema() {
            var temaPreferito = getCookie("temaPreferito");
            if (temaPreferito === "dark") {
                document.body.classList.add("dark-theme");
            } else {
                document.body.classList.remove("dark-theme");
            }
        }


        // Esegui le funzioni all'avvio della pagina
        window.onload = function() {
            traduciPagina(); // Traduci la pagina
            applicaTema(); // Applico il tema
            console.log(localStorage.getItem('theme'))
            if(localStorage.getItem('theme') == 'dark'){
                document.getElementById("box").style.backgroundColor = "rgba(0, 0, 0, 0.25)";
                console.log("ciaoo");
            }
            else{
                document.getElementById("box").style.backgroundColor = "rgba(255, 255, 255, 0.25)";
            }
        };