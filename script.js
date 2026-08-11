document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       CONFIGURACIÓN
    ===================================================== */

    const photos = [
        "assets/fotos/foto01.jpeg",
        "assets/fotos/foto02.jpeg",
        "assets/fotos/foto03.jpeg",
        "assets/fotos/foto04.jpeg",
        "assets/fotos/foto05.jpeg",
        "assets/fotos/foto06.jpeg",
        "assets/fotos/foto07.jpeg",
        "assets/fotos/foto08.jpeg",
        "assets/fotos/foto09.jpeg",
        "assets/fotos/foto10.jpeg",
        "assets/fotos/foto11.jpeg",
        "assets/fotos/foto12.jpeg",
        "assets/fotos/foto13.jpeg",
        "assets/fotos/foto14.jpeg",
        "assets/fotos/foto15.jpeg",
        "assets/fotos/foto16.jpeg"
    ];


    /* =====================================================
       7 CANCIONES
    ===================================================== */

    const songs = [

        {
            title: "Jósean Log - Beso",
            artist: "Jósean Log",
            src: "assets/musica/cancion01.mp3",
            cover: "assets/fotos/foto01.jpeg"
        },

        {
            title: "Bruno Mars - Risk It All",
            artist: "Bruno Mars",
            src: "assets/musica/cancion02.mp3",
            cover: "assets/fotos/foto02.jpeg"
        },

        {
            title: "Baby I'm Yours",
            artist: "Official Arctic Monkeys",
            src: "assets/musica/cancion03.mp3",
            cover: "assets/fotos/foto03.jpeg"
        },

        {
            title: "I Wanna Be Yours",
            artist: "Official Arctic Monkeys",
            src: "assets/musica/cancion04.mp3",
            cover: "assets/fotos/foto04.jpeg"
        },

        {
            title: "Ricardo Montaner - Bésame",
            artist: "Ricardo Monataner",
            src: "assets/musica/cancion05.mp3",
            cover: "assets/fotos/foto05.jpeg"
        },

        {
            title: "Made In Japan",
            artist: "Buck Owens",
            src: "assets/musica/cancion06.mp3",
            cover: "assets/fotos/foto06.jpeg"
        },

     

    ];


    /* =====================================================
       COSAS QUE SE PUEDEN PERSONALIZAR
    ===================================================== */

    const qualities = [

        {
            title: "Tu sonrisa",
            text: "Hay algo en tu sonrisa que consigue hacer especial incluso un momento sencillo."
        },

        {
            title: "Tu forma de ser",
            text: "Me encanta esa manera tan tuya de ser, porque no hay nadie que pueda reemplazarla."
        },

        {
            title: "Tu compañía",
            text: "Hasta los momentos más simples se sienten diferentes cuando estoy contigo."
        },

        {
            title: "Tus detalles",
            text: "Son esas pequeñas cosas que haces las que terminan quedándose conmigo."
        },

        {
            title: "Tu forma de querer",
            text: "Porque sentir tu cariño hace que muchos momentos tengan un significado diferente."
        },

        {
            title: "Simplemente tú",
            text: "Porque podría escribir muchas razones, pero al final todas llevan al mismo lugar: eres tú."
        }

    ];


    /* =====================================================
       ELEMENTOS
    ===================================================== */

    const cover =
        document.getElementById("cover");

    const startButton =
        document.getElementById("startButton");

    const qualitiesGrid =
        document.getElementById("qualitiesGrid");

    const gallery =
        document.getElementById("gallery");

    const playlist =
        document.getElementById("playlist");

    const audioPlayer =
        document.getElementById("audioPlayer");

    const backgroundMusic =
    document.getElementById("backgroundMusic");

    const playButton =
        document.getElementById("playButton");

    const previousButton =
        document.getElementById("previousButton");

    const nextButton =
        document.getElementById("nextButton");

    const progress =
        document.getElementById("progress");

    const progressBar =
        document.getElementById("progressBar");

    const currentTime =
        document.getElementById("currentTime");

    const duration =
        document.getElementById("duration");

    const trackTitle =
        document.getElementById("trackTitle");

    const trackArtist =
        document.getElementById("trackArtist");

    const albumArt =
        document.getElementById("albumArt");

    const particles =
        document.getElementById("particles");


/* =====================================================
   VISOR DE FOTOGRAFÍAS
===================================================== */

const photoViewer =
    document.getElementById("photoViewer");

const viewerImage =
    document.getElementById("viewerImage");

const viewerClose =
    document.getElementById("viewerClose");

const viewerPrev =
    document.getElementById("viewerPrev");

const viewerNext =
    document.getElementById("viewerNext");

const viewerCounter =
    document.getElementById("viewerCounter");

let selectedPhoto = 0;
    /* =====================================================
       ESTADO
    ===================================================== */

    let currentSong = 0;


    /* =====================================================
       INICIALIZAR
    ===================================================== */

    createParticles();

    createQualities();

    createGallery();

    setupPhotoViewer();

    createPlaylist();

    loadSong(0);

    setupRevealAnimations();


    /* =====================================================
       BOTÓN COMENZAR
    ===================================================== */
startButton.addEventListener(
    "click",
    () => {

        cover.classList.add("hidden");

        backgroundMusic.volume = 0.22;

        backgroundMusic
            .play()
            .catch(() => {
                // El navegador puede bloquear
                // el audio hasta una interacción.
            });

        setTimeout(() => {

            document
                .querySelector(".intro")
                ?.scrollIntoView({
                    behavior: "smooth"
                });

        }, 600);

    }
);
    /* =====================================================
       PARTÍCULAS
    ===================================================== */

    function createParticles() {

        const amount =
            window.innerWidth <= 650
                ? 18
                : 30;

        for (
            let i = 0;
            i < amount;
            i++
        ) {

            const particle =
                document.createElement("span");

            particle.className =
                "particle";

            const size =
                Math.random() * 4 + 2;

            const left =
                Math.random() * 100;

            const duration =
                Math.random() * 12 + 10;

            const delay =
                Math.random() * 10;

            const drift =
                (Math.random() - 0.5) * 180;

            particle.style.width =
                `${size}px`;

            particle.style.height =
                `${size}px`;

            particle.style.left =
                `${left}%`;

            particle.style.animationDuration =
                `${duration}s`;

            particle.style.animationDelay =
                `${delay}s`;

            particle.style.setProperty(
                "--drift",
                `${drift}px`
            );

            particles.appendChild(
                particle
            );
        }
    }


    /* =====================================================
       TARJETAS DE CAMILA
    ===================================================== */

    function createQualities() {

        qualitiesGrid.innerHTML = "";

        qualities.forEach(
            (quality, index) => {

                const card =
                    document.createElement("article");

                card.className =
                    "quality-card";

                card.innerHTML = `

                    <span class="quality-number">
                        ${String(index + 1).padStart(2, "0")}
                    </span>

                    <h3>
                        ${quality.title}
                    </h3>

                    <p>
                        ${quality.text}
                    </p>

                `;

                qualitiesGrid.appendChild(
                    card
                );

            }
        );
    }


    /* =====================================================
       GALERÍA DE 16 FOTOS
    ===================================================== */

    function createGallery() {

        gallery.innerHTML = "";

        photos.forEach(
            (photo, index) => {

                const card =
                    document.createElement("article");

                card.className =
                    "photo-card";

                card.innerHTML = `

                    <span class="photo-number">
                        ${String(index + 1).padStart(2, "0")}
                    </span>

                    <img
                        src="${photo}"
                        alt="Recuerdo ${index + 1} de Camila y Sebastián"
                        loading="lazy"
                    >

                `;

                gallery.appendChild(
                    card
                );

            }
        );
    }


    /* =====================================================
       PLAYLIST
    ===================================================== */

    function createPlaylist() {

        playlist.innerHTML = "";

        songs.forEach(
            (song, index) => {

                const item =
                    document.createElement("div");

                item.className =
                    "song";

                item.dataset.index =
                    index;

                item.innerHTML = `

                    <span class="song-number">
                        ${String(index + 1).padStart(2, "0")}
                    </span>

                    <div class="song-info">

                        <div class="song-title">
                            ${song.title}
                        </div>

                        <div class="song-artist">
                            ${song.artist}
                        </div>

                    </div>

                    <span class="song-duration">
                        --
                    </span>

                `;

                item.addEventListener(
                    "click",
                    () => {

                        loadSong(index);

                        playSong();

                    }
                );

                playlist.appendChild(
                    item
                );

            }
        );
    }


    /* =====================================================
       CARGAR CANCIÓN
    ===================================================== */

    function loadSong(index) {

        if (
            index < 0 ||
            index >= songs.length
        ) {
            return;
        }

        currentSong =
            index;

        const song =
            songs[currentSong];


        audioPlayer.src =
            song.src;

        audioPlayer.load();


        trackTitle.textContent =
            song.title;

        trackArtist.textContent =
            song.artist;


        if (song.cover) {

            albumArt.innerHTML = `

                <img
                    src="${song.cover}"
                    alt="${song.title}"
                >

            `;

        } else {

            albumArt.innerHTML = `

                <div class="album-placeholder">
                    ♫
                </div>

            `;

        }


        updatePlaylist();

        resetProgress();

    }


    /* =====================================================
       REPRODUCIR
    ===================================================== */

    function playSong() {

    backgroundMusic.pause();

    const promise =
        audioPlayer.play();

    if (!promise) {
        return;
    }

    promise
        .then(() => {

            updatePlayButton(true);

        })
        .catch(() => {

            updatePlayButton(false);

        });

}

    /* =====================================================
       PAUSAR
    ===================================================== */

   function pauseSong() {

    audioPlayer.pause();

    updatePlayButton(false);

    backgroundMusic
        .play()
        .catch(() => {});

}


    /* =====================================================
       PLAY / PAUSE
    ===================================================== */

    playButton.addEventListener(
        "click",
        () => {

            if (
                audioPlayer.paused
            ) {

                playSong();

            } else {

                pauseSong();

            }

        }
    );


    /* =====================================================
       ACTUALIZAR BOTÓN
    ===================================================== */

    function updatePlayButton(
        playing
    ) {

        playButton.textContent =
            playing
                ? "Ⅱ"
                : "▶";

        playButton.setAttribute(
            "aria-label",
            playing
                ? "Pausar"
                : "Reproducir"
        );

    }


    /* =====================================================
       ANTERIOR
    ===================================================== */

    previousButton.addEventListener(
        "click",
        () => {

            currentSong--;

            if (
                currentSong < 0
            ) {

                currentSong =
                    songs.length - 1;

            }

            loadSong(
                currentSong
            );

            playSong();

        }
    );


    /* =====================================================
       SIGUIENTE
    ===================================================== */

    nextButton.addEventListener(
        "click",
        () => {

            currentSong++;

            if (
                currentSong >=
                songs.length
            ) {

                currentSong = 0;

            }

            loadSong(
                currentSong
            );

            playSong();

        }
    );


    /* =====================================================
       AL TERMINAR UNA CANCIÓN
    ===================================================== */

    audioPlayer.addEventListener(
        "ended",
        () => {

            /*
                No cambia automáticamente
                a la siguiente canción.
            */

            updatePlayButton(false);

            progress.style.width =
                "0%";

        }
    );


    /* =====================================================
       TIEMPO DE REPRODUCCIÓN
    ===================================================== */

    audioPlayer.addEventListener(
        "timeupdate",
        () => {

            if (
                !audioPlayer.duration
            ) {
                return;
            }

            const percentage =
                (
                    audioPlayer.currentTime /
                    audioPlayer.duration
                ) * 100;

            progress.style.width =
                `${percentage}%`;

            currentTime.textContent =
                formatTime(
                    audioPlayer.currentTime
                );

        }
    );


    /* =====================================================
       DURACIÓN
    ===================================================== */

    audioPlayer.addEventListener(
        "loadedmetadata",
        () => {

            duration.textContent =
                formatTime(
                    audioPlayer.duration
                );

            updateSongDuration(
                currentSong,
                audioPlayer.duration
            );

        }
    );


    /* =====================================================
       BARRA DE PROGRESO
    ===================================================== */

    progressBar.addEventListener(
        "click",
        event => {

            if (
                !audioPlayer.duration
            ) {
                return;
            }

            const rect =
                progressBar.getBoundingClientRect();

            const position =
                event.clientX -
                rect.left;

            const percentage =
                position /
                rect.width;

            audioPlayer.currentTime =
                percentage *
                audioPlayer.duration;

        }
    );


    /* =====================================================
       FORMATO DE TIEMPO
    ===================================================== */

    function formatTime(
        seconds
    ) {

        if (
            !seconds ||
            isNaN(seconds)
        ) {

            return "0:00";

        }

        const minutes =
            Math.floor(
                seconds / 60
            );

        const remaining =
            Math.floor(
                seconds % 60
            );

        return `${minutes}:${String(
            remaining
        ).padStart(2, "0")}`;

    }


    /* =====================================================
       DURACIÓN DE CANCIONES
    ===================================================== */

    function updateSongDuration(
        index,
        time
    ) {

        const songsElements =
            document.querySelectorAll(
                ".song"
            );

        const songElement =
            songsElements[index];

        if (!songElement) {
            return;
        }

        const durationElement =
            songElement.querySelector(
                ".song-duration"
            );

        durationElement.textContent =
            formatTime(time);

    }


    /* =====================================================
       PLAYLIST ACTIVA
    ===================================================== */

    function updatePlaylist() {

        const items =
            document.querySelectorAll(
                ".song"
            );

        items.forEach(
            (item, index) => {

                item.classList.toggle(
                    "active",
                    index ===
                    currentSong
                );

            }
        );

    }


    /* =====================================================
       RESET
    ===================================================== */

    function resetProgress() {

        progress.style.width =
            "0%";

        currentTime.textContent =
            "0:00";

        duration.textContent =
            "0:00";

    }


    /* =====================================================
       ANIMACIONES DE SCROLL
    ===================================================== */

    function setupRevealAnimations() {

        const elements =
            document.querySelectorAll(
                ".quality-card, .photo-card"
            );

        const observer =
            new IntersectionObserver(
                entries => {

                    entries.forEach(
                        entry => {

                            if (
                                entry.isIntersecting
                            ) {

                                entry.target
                                    .classList
                                    .add(
                                        "visible"
                                    );

                                observer.unobserve(
                                    entry.target
                                );

                            }

                        }
                    );

                },
                {
                    threshold: 0.12
                }
            );


        elements.forEach(
            element => {

                observer.observe(
                    element
                );

            }
        );

    }

/* =====================================================
   CONFIGURAR VISOR
===================================================== */

function setupPhotoViewer() {

    const photoCards =
        document.querySelectorAll(
            ".photo-card"
        );

    photoCards.forEach(
        (card, index) => {

            card.addEventListener(
                "click",
                () => {

                    openPhoto(index);

                }
            );

        }
    );


    viewerClose.addEventListener(
        "click",
        closePhoto
    );


    viewerPrev.addEventListener(
        "click",
        () => {

            selectedPhoto--;

            if (
                selectedPhoto < 0
            ) {

                selectedPhoto =
                    photos.length - 1;

            }

            updateViewer();

        }
    );


    viewerNext.addEventListener(
        "click",
        () => {

            selectedPhoto++;

            if (
                selectedPhoto >=
                photos.length
            ) {

                selectedPhoto = 0;

            }

            updateViewer();

        }
    );


    /* Cerrar tocando el fondo */

    photoViewer.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                photoViewer
            ) {

                closePhoto();

            }

        }
    );


    /* Teclado */

    document.addEventListener(
        "keydown",
        event => {

            if (
                !photoViewer.classList
                    .contains("active")
            ) {
                return;
            }


            if (
                event.key === "Escape"
            ) {

                closePhoto();

            }


            if (
                event.key === "ArrowLeft"
            ) {

                viewerPrev.click();

            }


            if (
                event.key === "ArrowRight"
            ) {

                viewerNext.click();

            }

        }
    );


    /* Swipe en celular */

    let touchStartX = 0;

    viewerImage.addEventListener(
        "touchstart",
        event => {

            touchStartX =
                event.touches[0].clientX;

        },
        {
            passive: true
        }
    );


    viewerImage.addEventListener(
        "touchend",
        event => {

            const touchEndX =
                event.changedTouches[0].clientX;

            const difference =
                touchStartX -
                touchEndX;


            if (
                Math.abs(difference) < 50
            ) {
                return;
            }


            if (
                difference > 0
            ) {

                viewerNext.click();

            } else {

                viewerPrev.click();

            }

        },
        {
            passive: true
        }
    );

}


/* =====================================================
   ABRIR FOTO
===================================================== */

function openPhoto(index) {

    selectedPhoto =
        index;

    updateViewer();

    photoViewer.classList.add(
        "active"
    );

    document.body.style.overflow =
        "hidden";

}


/* =====================================================
   ACTUALIZAR FOTO
===================================================== */

function updateViewer() {

    viewerImage.src =
        photos[selectedPhoto];

    viewerImage.alt =
        `Recuerdo ${selectedPhoto + 1} de Camila y Sebastián`;

    viewerCounter.textContent =
        `${String(selectedPhoto + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`;

}


/* =====================================================
   CERRAR VISOR
===================================================== */

function closePhoto() {

    photoViewer.classList.remove(
        "active"
    );

    document.body.style.overflow =
        "";

}
});