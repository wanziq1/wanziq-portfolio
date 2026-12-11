
/* =========================================================
   WAN ZIQRY PERSONAL WEBSITE
   IMD318 - PERSONAL SCRAPBOOK WEBSITE
   BURGUNDY CLASSIC MUSIC PLAYER
   ========================================================= */

(() => {
    "use strict";

    // Prevent the script from running twice.
    // Your HTML currently loads script.js in two places.
    if (window.__wanPortfolioInitialized) return;
    window.__wanPortfolioInitialized = true;

    /* =====================================================
       1. MUSIC PLAYLIST
       ===================================================== */

    const playlist = [
        {
            title: "Song 1",
            artist: "Personal Playlist",
            src: "media/song1.mp3"
        },
        {
            title: "Song 2",
            artist: "Personal Playlist",
            src: "media/song2.mp3"
        },
        {
            title: "Song 3",
            artist: "Personal Playlist",
            src: "media/song3.mp3"
        }
    ];

    let currentSong = 0;
    let playerExpanded = false;

    /* =====================================================
       2. MAIN ELEMENTS
       ===================================================== */

    const audio = document.getElementById("backgroundMusic");
    const vinylPlayer = document.getElementById("vinylPlayer");
    const vinylState = document.getElementById("vinylState");

    const mainContent = document.querySelector("main");
    const header = document.querySelector(".site-header");
    const navLinks = document.getElementById("navLinks");
    const menuToggle = document.getElementById("menuToggle");

    if (!audio || !vinylPlayer || !mainContent) {
        console.error("Music player or main website elements could not be found.");
        return;
    }

    /* =====================================================
       3. CREATE THE EXPANDED MUSIC PLAYER
       ===================================================== */

    const musicPanel = document.createElement("div");

    musicPanel.className = "music-panel";
    musicPanel.id = "musicPanel";
    musicPanel.setAttribute("aria-label", "Music player");

    musicPanel.innerHTML = `
        <div class="music-panel-header">
            <div class="music-panel-heading">
                <span class="music-eyebrow">WZ PERSONAL COLLECTION</span>
                <h3>Now Playing</h3>
            </div>

            <button
                type="button"
                class="music-close"
                id="musicClose"
                aria-label="Close music player"
            >×</button>
        </div>

        <div class="music-record-area">
            <div class="music-large-record" id="musicLargeRecord">
                <div class="music-record-center">
                    <span>WZ</span>
                    <small>♫</small>
                </div>
            </div>
        </div>

        <div class="music-track-information">
            <div>
                <h4 id="musicSongTitle">Song 1</h4>
                <p id="musicSongArtist">Personal Playlist</p>
            </div>

            <span class="music-playing-indicator" id="musicIndicator">♫</span>
        </div>

        <div class="music-progress-area">
            <input
                type="range"
                id="musicProgress"
                class="music-progress"
                min="0"
                max="100"
                value="0"
                step="0.1"
                aria-label="Music progress"
            >

            <div class="music-time">
                <span id="musicCurrentTime">0:00</span>
                <span id="musicDuration">0:00</span>
            </div>
        </div>

        <div class="music-controls">
            <button
                type="button"
                id="musicPrevious"
                aria-label="Previous song"
                title="Previous song"
            >|◀</button>

            <button
                type="button"
                id="musicPlayPause"
                class="music-main-control"
                aria-label="Play music"
                title="Play / pause"
            >▶</button>

            <button
                type="button"
                id="musicNext"
                aria-label="Next song"
                title="Next song"
            >▶|</button>
        </div>

        <div class="music-volume-area">
            <span>VOLUME</span>

            <input
                type="range"
                id="musicVolume"
                min="0"
                max="1"
                step="0.01"
                value="0.7"
                aria-label="Music volume"
            >
        </div>

        <div class="music-playlist-heading">
            <span>YOUR PLAYLIST</span>
            <span id="musicPlaylistCount">03 TRACKS</span>
        </div>

        <div class="music-playlist" id="musicPlaylist"></div>
    `;

    document.body.appendChild(musicPanel);

    /* =====================================================
       4. MUSIC PLAYER ELEMENTS
       ===================================================== */

    const musicClose = document.getElementById("musicClose");
    const musicLargeRecord = document.getElementById("musicLargeRecord");

    const musicSongTitle = document.getElementById("musicSongTitle");
    const musicSongArtist = document.getElementById("musicSongArtist");

    const musicProgress = document.getElementById("musicProgress");
    const musicCurrentTime = document.getElementById("musicCurrentTime");
    const musicDuration = document.getElementById("musicDuration");

    const musicPlayPause = document.getElementById("musicPlayPause");
    const musicPrevious = document.getElementById("musicPrevious");
    const musicNext = document.getElementById("musicNext");

    const musicVolume = document.getElementById("musicVolume");
    const musicPlaylist = document.getElementById("musicPlaylist");

    /* =====================================================
       5. MUSIC PLAYER FUNCTIONS
       ===================================================== */

    function formatTime(seconds) {
        if (!Number.isFinite(seconds)) return "0:00";

        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);

        return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
    }

    function updatePlayerAppearance() {
        const playing = !audio.paused;

        vinylPlayer.classList.toggle("playing", playing);
        musicLargeRecord.classList.toggle("playing", playing);

        vinylPlayer.setAttribute("aria-pressed", String(playing));
        vinylPlayer.setAttribute(
            "aria-label",
            playing ? "Open music player, music is playing" : "Open music player"
        );

        musicPlayPause.textContent = playing ? "Ⅱ" : "▶";

        musicPlayPause.setAttribute(
            "aria-label",
            playing ? "Pause music" : "Play music"
        );

        if (vinylState) {
            vinylState.textContent = playing ? "NOW PLAYING" : "MUSIC PLAYER";
        }

        document.body.classList.toggle("music-playing", playing);
    }

    function updateSongInformation() {
        const song = playlist[currentSong];

        musicSongTitle.textContent = song.title;
        musicSongArtist.textContent = song.artist;

        document.querySelectorAll(".music-playlist-item").forEach((item, index) => {
            item.classList.toggle("active", index === currentSong);

            const indicator = item.querySelector(".playlist-status");

            if (indicator) {
                indicator.textContent = index === currentSong ? "♫" : "♪";
            }
        });
    }

    function loadSong(index, autoplay = false) {
        currentSong = (index + playlist.length) % playlist.length;

        const song = playlist[currentSong];

        audio.src = song.src;
        audio.load();

        updateSongInformation();

        musicProgress.value = 0;
        musicCurrentTime.textContent = "0:00";
        musicDuration.textContent = "0:00";

        if (autoplay) {
            playMusic();
        } else {
            updatePlayerAppearance();
        }
    }

    async function playMusic() {
        try {
            await audio.play();
            updatePlayerAppearance();
        } catch (error) {
            console.warn(
                "Unable to play music. Please check the MP3 file paths.",
                error
            );

            if (vinylState) {
                vinylState.textContent = "CHECK MUSIC FILE";
            }
        }
    }

    function pauseMusic() {
        audio.pause();
        updatePlayerAppearance();
    }

    function toggleMusic() {
        if (audio.paused) {
            playMusic();
        } else {
            pauseMusic();
        }
    }

    function nextSong() {
        loadSong(currentSong + 1, true);
    }

    function previousSong() {
        if (audio.currentTime > 3) {
            audio.currentTime = 0;
            return;
        }

        loadSong(currentSong - 1, true);
    }

    /* =====================================================
       6. BUILD PLAYLIST
       ===================================================== */

    function createPlaylist() {
        musicPlaylist.innerHTML = "";

        playlist.forEach((song, index) => {
            const item = document.createElement("button");

            item.type = "button";
            item.className = "music-playlist-item";

            item.innerHTML = `
                <span class="playlist-number">
                    ${String(index + 1).padStart(2, "0")}
                </span>

                <span class="playlist-track-info">
                    <strong></strong>
                    <small></small>
                </span>

                <span class="playlist-status">♪</span>
            `;

            item.querySelector("strong").textContent = song.title;
            item.querySelector("small").textContent = song.artist;

            item.addEventListener("click", () => {
                loadSong(index, true);
            });

            musicPlaylist.appendChild(item);
        });

        updateSongInformation();
    }

    /* =====================================================
       7. PLAYER EVENT LISTENERS
       ===================================================== */

    vinylPlayer.addEventListener("click", () => {
        playerExpanded = !playerExpanded;

        musicPanel.classList.toggle("open", playerExpanded);
        vinylPlayer.classList.toggle("expanded", playerExpanded);
    });

    musicClose.addEventListener("click", () => {
        playerExpanded = false;

        musicPanel.classList.remove("open");
        vinylPlayer.classList.remove("expanded");
    });

    musicPlayPause.addEventListener("click", toggleMusic);
    musicPrevious.addEventListener("click", previousSong);
    musicNext.addEventListener("click", nextSong);

    audio.addEventListener("play", updatePlayerAppearance);
    audio.addEventListener("pause", updatePlayerAppearance);

    audio.addEventListener("ended", () => {
        nextSong();
    });

    audio.addEventListener("loadedmetadata", () => {
        musicDuration.textContent = formatTime(audio.duration);
    });

    audio.addEventListener("timeupdate", () => {
        if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;

        const progress = (audio.currentTime / audio.duration) * 100;

        musicProgress.value = progress;
        musicCurrentTime.textContent = formatTime(audio.currentTime);
        musicDuration.textContent = formatTime(audio.duration);
    });

    musicProgress.addEventListener("input", () => {
        if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;

        audio.currentTime = (Number(musicProgress.value) / 100) * audio.duration;
    });

    musicVolume.addEventListener("input", () => {
        audio.volume = Number(musicVolume.value);
    });

    audio.volume = 0.7;

    createPlaylist();
    loadSong(0, false);

    /* =====================================================
       8. MOBILE NAVIGATION
       ===================================================== */

    function closeMenu() {
        menuToggle?.classList.remove("open");
        navLinks?.classList.remove("open");

        menuToggle?.setAttribute("aria-expanded", "false");
    }

    menuToggle?.addEventListener("click", () => {
        const opened = navLinks.classList.toggle("open");

        menuToggle.classList.toggle("open", opened);
        menuToggle.setAttribute("aria-expanded", String(opened));
    });

    /* =====================================================
       9. HEADER SCROLL EFFECT
       ===================================================== */

    function updateHeader() {
        header?.classList.toggle("scrolled", window.scrollY > 25);
    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();

    /* =====================================================
       10. PAGE LOADER
       ===================================================== */

    const loader = document.getElementById("pageLoader");

    function hideLoader() {
        loader?.classList.add("done");
    }

    window.addEventListener("load", () => {
        setTimeout(hideLoader, 450);
    });

    setTimeout(hideLoader, 1800);

    /* =====================================================
       11. SCROLL REVEAL ANIMATIONS
       ===================================================== */

    let revealObserver = null;

    function initialiseReveal() {
        if (revealObserver) {
            revealObserver.disconnect();
        }

        if (!("IntersectionObserver" in window)) {
            document.querySelectorAll(".reveal").forEach(element => {
                element.classList.add("revealed");
            });

            return;
        }

        revealObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        document.querySelectorAll(".reveal").forEach(element => {
            revealObserver.observe(element);
        });
    }

    /* =====================================================
       12. UPDATE CURRENT YEAR
       ===================================================== */

    function updateCurrentYear() {
        document.querySelectorAll("#currentYear").forEach(element => {
            element.textContent = new Date().getFullYear();
        });
    }

    /* =====================================================
       13. GALLERY LIGHTBOX
       ===================================================== */

    function initialiseGallery() {
        const lightbox = document.getElementById("lightbox");
        const lightboxImage = document.getElementById("lightboxImage");
        const lightboxCaption = document.getElementById("lightboxCaption");
        const closeButton = document.getElementById("lightboxClose");

        if (!lightbox) return;

        function closeLightbox() {
            lightbox.classList.remove("open");
            lightbox.setAttribute("aria-hidden", "true");

            document.body.style.overflow = "";
        }

        document.querySelectorAll(".gallery-item").forEach(item => {
            item.addEventListener("click", () => {
                const image = item.dataset.full;

                if (lightboxImage) {
                    lightboxImage.src = image;
                }

                if (lightboxCaption) {
                    lightboxCaption.textContent = item.dataset.caption || "";
                }

                lightbox.classList.add("open");
                lightbox.setAttribute("aria-hidden", "false");

                document.body.style.overflow = "hidden";
            });
        });

        closeButton?.addEventListener("click", closeLightbox);

        lightbox.addEventListener("click", event => {
            if (event.target === lightbox) {
                closeLightbox();
            }
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeLightbox();
            }
        });
    }

    /* =====================================================
       14. CONTACT FORM
       ===================================================== */

    function initialiseContactForm() {
        const form = document.getElementById("contactForm");

        if (!form) return;

        form.addEventListener("submit", event => {
            event.preventDefault();

            if (!form.reportValidity()) return;

            const feedback = document.getElementById("formFeedback");

            if (feedback) {
                feedback.textContent =
                    "Thank you! Your message has been prepared in this demo. This form does not send email.";
            }

            form.reset();
        });
    }

    /* =====================================================
       15. FLOATING SCRAPBOOK DECORATIONS
       ===================================================== */

    const pageDecorations = {
        index: [
            ["✦", "star"], ["♡", "heart"], ["✧", "star"],
            ["★", "star"], ["❀", "flower"], ["✦", "star"]
        ],

        biodata: [
            ["♡", "heart"], ["❀", "flower"], ["✧", "star"],
            ["♥", "heart"], ["✿", "flower"], ["♡", "heart"]
        ],

        experience: [
            ["✦", "star"], ["⌁", "paper"], ["✧", "star"],
            ["✎", "paper"], ["★", "star"], ["⌇", "paper"]
        ],

        education: [
            ["★", "star"], ["✧", "star"], ["✎", "paper"],
            ["✦", "star"], ["✩", "star"], ["✧", "star"]
        ],

        family: [
            ["♡", "heart"], ["❀", "flower"], ["♥", "heart"],
            ["✿", "flower"], ["♡", "heart"], ["❁", "flower"]
        ],

        gallery: [
            ["✦", "star"], ["✧", "star"], ["♡", "heart"],
            ["★", "star"], ["✩", "star"], ["✦", "star"]
        ],

        skills: [
            ["✧", "star"], ["✦", "star"], ["✎", "paper"],
            ["★", "star"], ["✩", "star"], ["⌁", "paper"]
        ],

        contact: [
            ["✉", "paper"], ["♡", "heart"], ["✧", "star"],
            ["♥", "heart"], ["✉", "paper"], ["✦", "star"]
        ],

        reflection: [
            ["☾", "moon"], ["✦", "star"], ["✧", "star"],
            ["❧", "flower"], ["★", "star"], ["☽", "moon"]
        ]
    };

    function getCurrentPage() {
        const fileName = window.location.pathname
            .split("/")
            .pop()
            .replace(".html", "");

        return fileName || "index";
    }

    function createScrapbookDecorations() {
        document.getElementById("scrapbook-decorations")?.remove();

        const currentPage = getCurrentPage();

        const decorations =
            pageDecorations[currentPage] || pageDecorations.index;

        const container = document.createElement("div");

        container.id = "scrapbook-decorations";
        container.setAttribute("aria-hidden", "true");

        decorations.forEach(decoration => {
            const element = document.createElement("span");

            element.className = `scrapbook-decoration ${decoration[1]}`;
            element.textContent = decoration[0];

            element.style.left = `${5 + Math.random() * 90}%`;
            element.style.top = `${8 + Math.random() * 82}%`;

            const size = 18 + Math.random() * 20;
            const duration = 9 + Math.random() * 10;
            const delay = Math.random() * -12;

            element.style.fontSize = `${size}px`;
            element.style.setProperty("--float-duration", `${duration}s`);
            element.style.setProperty("--float-delay", `${delay}s`);

            container.appendChild(element);
        });

        document.body.appendChild(container);
    }

    /* =====================================================
       16. ACTIVE NAVIGATION LINK
       ===================================================== */

    function updateActiveNavigation(pageName) {
        document.querySelectorAll(".nav-link").forEach(link => {
            const linkPage = link.getAttribute("href")
                ?.split("/")
                .pop()
                .replace(".html", "");

            link.classList.toggle("active", linkPage === pageName);
        });
    }

    /* =====================================================
       17. PAGE INITIALISATION
       ===================================================== */

    function initialisePage() {
        initialiseReveal();
        initialiseGallery();
        initialiseContactForm();
        updateCurrentYear();
        createScrapbookDecorations();
        updateHeader();
    }

    initialisePage();

    /* =====================================================
       18. SPA NAVIGATION
       Keeps the same audio element alive between pages.
       ===================================================== */

    let navigationInProgress = false;

    function isInternalHTMLLink(link) {
        if (!link || !link.href) return false;

        const url = new URL(link.href, window.location.href);

        return (
            url.origin === window.location.origin &&
            url.pathname.endsWith(".html") &&
            !link.hasAttribute("download") &&
            link.target !== "_blank"
        );
    }

    async function navigateToPage(url, addHistory = true) {
        if (navigationInProgress) return;

        const targetURL = new URL(url, window.location.href);

        if (targetURL.pathname === window.location.pathname) {
            if (targetURL.hash) {
                document.querySelector(targetURL.hash)?.scrollIntoView({
                    behavior: "smooth"
                });
            }

            return;
        }

        navigationInProgress = true;

        try {
            const response = await fetch(targetURL.href);

            if (!response.ok) {
                throw new Error(`Page could not be loaded: ${response.status}`);
            }

            const html = await response.text();

            const parser = new DOMParser();
            const newDocument = parser.parseFromString(html, "text/html");

            const newMain = newDocument.querySelector("main");

            if (!newMain) {
                throw new Error("The requested page does not contain a main element.");
            }

            // Replace only the page content.
            // Header, footer, audio and music player remain in place.
            mainContent.innerHTML = newMain.innerHTML;

            // Update browser tab title.
            document.title = newDocument.title;

            // Update page description.
            const newDescription = newDocument.querySelector(
                'meta[name="description"]'
            );

            let currentDescription = document.querySelector(
                'meta[name="description"]'
            );

            if (newDescription) {
                if (!currentDescription) {
                    currentDescription = document.createElement("meta");
                    currentDescription.name = "description";
                    document.head.appendChild(currentDescription);
                }

                currentDescription.content = newDescription.content;
            }

            // Update navigation.
            const pageName = targetURL.pathname
                .split("/")
                .pop()
                .replace(".html", "");

            updateActiveNavigation(pageName);

            // Update browser history.
            if (addHistory) {
                history.pushState({}, "", targetURL.href);
            }

            // Reinitialise page-specific features.
            initialisePage();

            // Close mobile navigation.
            closeMenu();

            // Scroll to the top.
            window.scrollTo({
                top: 0,
                behavior: "instant"
            });

            // Hide the original loader.
            hideLoader();

        } catch (error) {
            console.error("Page navigation failed:", error);

            // If the SPA navigation fails, use normal navigation.
            window.location.href = targetURL.href;

        } finally {
            navigationInProgress = false;
        }
    }

    /* =====================================================
       19. INTERCEPT INTERNAL NAVIGATION
       ===================================================== */

    document.addEventListener("click", event => {
        const link = event.target.closest("a");

        if (!link || !isInternalHTMLLink(link)) return;

        if (
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey
        ) {
            return;
        }

        event.preventDefault();

        navigateToPage(link.href);
    });

    /* =====================================================
       20. BROWSER BACK AND FORWARD BUTTONS
       ===================================================== */

    window.addEventListener("popstate", () => {
        navigateToPage(window.location.href, false);
    });

    /* =====================================================
       21. CLOSE PLAYER WITH ESCAPE
       ===================================================== */

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && playerExpanded) {
            playerExpanded = false;

            musicPanel.classList.remove("open");
            vinylPlayer.classList.remove("expanded");
        }
    });

    /* =====================================================
       22. INITIAL PLAYER STATE
       ===================================================== */

    updatePlayerAppearance();

})();
