(function () {

    "use strict";

    /* =====================================
       PHOTO GALLERY
    ===================================== */

    const photos = [
        "./gallery/photo-01.jpg",
        "./gallery/photo-02.jpg",
        "./gallery/photo-03.jpg"
    ];

    /* =====================================
       VOICE MEMOS
    ===================================== */

    const voiceTracks = [
        {
            title: "Hey, LJ!",
            src: "./voice/voice-01.mp3"
        },
        {
            title: "Things I wanted to say",
            src: "./voice/voice-02.mp3"
        },
        {
            title: "Before you go",
            src: "./voice/voice-03.mp3"
        }
    ];

    /* =====================================
       HTML ELEMENTS
    ===================================== */

    const get = id => document.getElementById(id);

    const garden = get("garden");
    const house = get("houseScreen");

    const openHouse = get("openHouse");
    const backFromHouse = get("backFromHouse");

    const cameraButton = get("openCamera");
    const cameraModal = get("cameraModal");
    const closeCamera = get("closeCamera");
    const photoGallery = get("photoGallery");

    const photoViewer = get("photoViewer");
    const fullPhoto = get("fullPhoto");
    const closePhoto = get("closePhoto");
    const previousPhoto = get("previousPhoto");
    const nextPhoto = get("nextPhoto");
    const photoCounter = get("photoCounter");

    const mp3Button = get("openMP3");
    const mp3Modal = get("mp3Modal");
    const closeMP3 = get("closeMP3");

    const voice = get("houseVoice");
    const bgMusic = get("bgMusic");

    const playVoice = get("playVoice");
    const previousVoice = get("previousVoice");
    const nextVoice = get("nextVoice");
    const voiceMenu = get("voiceMenu");
    const voicePlaylist = get("voicePlaylist");

    const trackTitle = get("voiceTrackTitle");
    const trackNumber = get("voiceTrackNumber");
    const voiceProgress = get("voiceProgress");
    const voiceCurrentTime = get("voiceCurrentTime");
    const voiceDuration = get("voiceDuration");
    const voiceStatus = get("voiceStatus");

    /* CHECK REQUIRED ELEMENTS */

    const requiredIds = [
        "garden",
        "houseScreen",
        "openHouse",
        "backFromHouse",
        "openCamera",
        "cameraModal",
        "closeCamera",
        "photoGallery",
        "photoViewer",
        "fullPhoto",
        "closePhoto",
        "previousPhoto",
        "nextPhoto",
        "photoCounter",
        "openMP3",
        "mp3Modal",
        "closeMP3",
        "houseVoice",
        "playVoice",
        "previousVoice",
        "nextVoice",
        "voiceMenu",
        "voicePlaylist",
        "voiceTrackTitle",
        "voiceTrackNumber",
        "voiceProgress",
        "voiceCurrentTime",
        "voiceDuration",
        "voiceStatus"
    ];

    const missingIds = requiredIds.filter(id => !get(id));

    if (missingIds.length) {
        console.warn("House missing HTML elements:", missingIds);
        return;
    }

    /* =====================================
       VARIABLES
    ===================================== */

    let currentPhoto = 0;
    let currentTrack = 0;
    let gardenScrollPosition = 0;
    let resumeBackgroundMusic = false;
    let playbackRequest = 0;
    let previousOverflow = "";

    /* =====================================
       MODAL HELPERS
    ===================================== */

    function showModal(modal) {

        const anyModalOpen =
            !cameraModal.hidden ||
            !photoViewer.hidden ||
            !mp3Modal.hidden;

        if (!anyModalOpen) {
            previousOverflow = document.body.style.overflow;
        }

        modal.hidden = false;
        document.body.style.overflow = "hidden";

        const closeButton = modal.querySelector(".house-close");

        if (closeButton) {
            closeButton.focus();
        }
    }

    function hideModal(modal) {

        modal.hidden = true;

        if (
            cameraModal.hidden &&
            photoViewer.hidden &&
            mp3Modal.hidden
        ) {
            document.body.style.overflow = previousOverflow;
        }
    }

    /* =====================================
       ENTER AND LEAVE HOUSE
    ===================================== */

    openHouse.addEventListener("click", function () {

        gardenScrollPosition = window.scrollY;

        garden.classList.add("hidden");
        house.hidden = false;

        window.scrollTo(0, 0);

        backFromHouse.focus();

    });

    backFromHouse.addEventListener("click", function () {

        closeVoicePlayer();

        hideModal(photoViewer);
        hideModal(cameraModal);

        house.hidden = true;
        garden.classList.remove("hidden");

        openHouse.focus({ preventScroll: true });

        window.scrollTo(0, gardenScrollPosition);

    });

    /* =====================================
       CAMERA GALLERY
    ===================================== */

    function renderGallery() {

        photoGallery.innerHTML = "";

        if (!photos.length) {
            photoGallery.textContent = "No photos yet.";
            return;
        }

        photos.forEach(function (src, index) {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "gallery-photo";

            button.setAttribute(
                "aria-label",
                "View photo " + (index + 1)
            );

            const image = document.createElement("img");

            image.src = src;
            image.alt = "Photo " + (index + 1);
            image.loading = "lazy";

            const label = document.createElement("span");

            label.textContent =
                "FRAME " + String(index + 1).padStart(2, "0");

            button.appendChild(image);
            button.appendChild(label);

            button.addEventListener("click", function () {
                openPhoto(index);
            });

            photoGallery.appendChild(button);

        });

    }

    cameraButton.addEventListener("click", function () {

        renderGallery();
        showModal(cameraModal);

    });

    closeCamera.addEventListener("click", function () {

        hideModal(cameraModal);
        cameraButton.focus();

    });

    /* =====================================
       FULL SIZE PHOTO VIEWER
    ===================================== */

    function openPhoto(index) {

        if (!photos.length) return;

        currentPhoto = index;

        updatePhoto();
        showModal(photoViewer);

    }

    function updatePhoto() {

        fullPhoto.src = photos[currentPhoto];

        fullPhoto.alt = "Photo " + (currentPhoto + 1);

        photoCounter.textContent =
            (currentPhoto + 1) + " / " + photos.length;

    }

    previousPhoto.addEventListener("click", function () {

        if (!photos.length) return;

        currentPhoto =
            (currentPhoto - 1 + photos.length) % photos.length;

        updatePhoto();

    });

    nextPhoto.addEventListener("click", function () {

        if (!photos.length) return;

        currentPhoto =
            (currentPhoto + 1) % photos.length;

        updatePhoto();

    });

    closePhoto.addEventListener("click", function () {

        hideModal(photoViewer);

        const selectedPhoto =
            photoGallery.children[currentPhoto];

        if (selectedPhoto) {
            selectedPhoto.focus();
        }

    });

    /* =====================================
       BACKGROUND MUSIC CONTROL
    ===================================== */

    function pauseBackgroundMusic() {

        if (bgMusic && !bgMusic.paused) {

            resumeBackgroundMusic = true;

            bgMusic.pause();

        }

    }

    function restoreBackgroundMusic() {

        const shouldResume = resumeBackgroundMusic;

        resumeBackgroundMusic = false;

        if (bgMusic && shouldResume) {

            bgMusic.play().catch(function () {

                console.log(
                    "Background music needs user interaction."
                );

            });

        }

    }

    /* =====================================
       MP3 PLAYER
    ===================================== */

    function formatTime(seconds) {

        if (!Number.isFinite(seconds)) return "0:00";

        const minutes = Math.floor(seconds / 60);

        const remainingSeconds = Math.floor(seconds % 60);

        return minutes + ":" +
            String(remainingSeconds).padStart(2, "0");

    }

    function loadTrack(index) {

        if (!voiceTracks.length) return;

        playbackRequest++;

        voice.pause();

        currentTrack = index;

        const track = voiceTracks[currentTrack];

        voice.src = track.src;

        voice.load();

        trackTitle.textContent = track.title;

        trackNumber.textContent =
            String(currentTrack + 1).padStart(2, "0") +
            " / " +
            String(voiceTracks.length).padStart(2, "0");

        voiceProgress.value = 0;

        voiceCurrentTime.textContent = "0:00";
        voiceDuration.textContent = "0:00";

        voiceStatus.textContent = "Ready to play";

        playVoice.textContent = "▶";

        renderPlaylist();

    }

    async function startVoice() {

        if (!voiceTracks.length) return;

        const request = ++playbackRequest;

        pauseBackgroundMusic();

        voiceStatus.textContent = "Loading...";

        try {

            await voice.play();

            if (request !== playbackRequest) return;

            if (mp3Modal.hidden) {

                voice.pause();
                restoreBackgroundMusic();

                return;

            }

            playVoice.textContent = "Ⅱ";
            voiceStatus.textContent = "Now playing";

        } catch (error) {

            if (request !== playbackRequest) return;

            voiceStatus.textContent = "Audio unavailable";

            playVoice.textContent = "▶";

            restoreBackgroundMusic();

            console.warn("Voice playback failed:", error);

        }

    }

    function pauseVoice() {

        playbackRequest++;

        voice.pause();

        playVoice.textContent = "▶";
        voiceStatus.textContent = "Paused";

        restoreBackgroundMusic();

    }

    function closeVoicePlayer() {

        pauseVoice();

        hideModal(mp3Modal);

        voicePlaylist.hidden = true;

    }

    mp3Button.addEventListener("click", function () {

        if (!voice.getAttribute("src")) {
            loadTrack(currentTrack);
        }

        showModal(mp3Modal);

    });

    closeMP3.addEventListener("click", function () {

        closeVoicePlayer();
        mp3Button.focus();

    });

    playVoice.addEventListener("click", function () {

        if (voice.paused) {
            startVoice();
        } else {
            pauseVoice();
        }

    });

    /* PREVIOUS / NEXT TRACK */

    function changeTrack(index) {

        const wasPlaying = !voice.paused;

        loadTrack(index);

        if (wasPlaying) {
            startVoice();
        } else {
            restoreBackgroundMusic();
        }

    }

    previousVoice.addEventListener("click", function () {

        if (!voiceTracks.length) return;

        const index =
            (currentTrack - 1 + voiceTracks.length) %
            voiceTracks.length;

        changeTrack(index);

    });

    nextVoice.addEventListener("click", function () {

        if (!voiceTracks.length) return;

        const index =
            (currentTrack + 1) % voiceTracks.length;

        changeTrack(index);

    });

    /* =====================================
       PLAYBACK PROGRESS
    ===================================== */

    voice.addEventListener("loadedmetadata", function () {

        voiceDuration.textContent =
            formatTime(voice.duration);

    });

    voice.addEventListener("timeupdate", function () {

        if (
            Number.isFinite(voice.duration) &&
            voice.duration > 0
        ) {

            voiceProgress.value =
                (voice.currentTime / voice.duration) * 100;

        }

        voiceCurrentTime.textContent =
            formatTime(voice.currentTime);

    });

    voiceProgress.addEventListener("input", function () {

        if (
            Number.isFinite(voice.duration) &&
            voice.duration > 0
        ) {

            voice.currentTime =
                (Number(voiceProgress.value) / 100) *
                voice.duration;

        }

    });

    voice.addEventListener("ended", function () {

        playbackRequest++;

        playVoice.textContent = "▶";

        voiceStatus.textContent = "Finished";

        restoreBackgroundMusic();

    });

    voice.addEventListener("error", function () {

        voiceStatus.textContent = "Audio unavailable";

        playVoice.textContent = "▶";

        restoreBackgroundMusic();

    });

    /* =====================================
       VOICE PLAYLIST MENU
    ===================================== */

    function renderPlaylist() {

        voicePlaylist.innerHTML = "";

        voiceTracks.forEach(function (track, index) {

            const button = document.createElement("button");

            button.type = "button";

            button.className =
                "voice-list-item" +
                (index === currentTrack ? " active" : "");

            button.textContent =
                String(index + 1).padStart(2, "0") +
                " · " + track.title;

            button.addEventListener("click", function () {

                loadTrack(index);

                voicePlaylist.hidden = true;

                startVoice();

            });

            voicePlaylist.appendChild(button);

        });

    }

    voiceMenu.addEventListener("click", function () {

        voicePlaylist.hidden = !voicePlaylist.hidden;

    });

    /* =====================================
       CLICK OUTSIDE MODALS
    ===================================== */

    cameraModal.addEventListener("click", function (event) {

        if (event.target === cameraModal) {
            closeCamera.click();
        }

    });

    photoViewer.addEventListener("click", function (event) {

        if (event.target === photoViewer) {
            closePhoto.click();
        }

    });

    mp3Modal.addEventListener("click", function (event) {

        if (event.target === mp3Modal) {
            closeMP3.click();
        }

    });

    /* =====================================
       KEYBOARD CONTROLS
    ===================================== */

    document.addEventListener("keydown", function (event) {

        if (house.hidden) return;

        const activeModal =
            !photoViewer.hidden ? photoViewer :
            !mp3Modal.hidden ? mp3Modal :
            !cameraModal.hidden ? cameraModal :
            null;

        if (event.key === "Escape" && activeModal) {

            event.preventDefault();

            if (activeModal === photoViewer) {
                closePhoto.click();
            } else if (activeModal === mp3Modal) {
                closeMP3.click();
            } else {
                closeCamera.click();
            }

        }

        if (!photoViewer.hidden) {

            if (event.key === "ArrowLeft") {
                previousPhoto.click();
            }

            if (event.key === "ArrowRight") {
                nextPhoto.click();
            }

        }

        if (event.key === "Tab" && activeModal) {

            const focusable = Array.from(
                activeModal.querySelectorAll(
                    "button:not([disabled]), input:not([disabled])"
                )
            ).filter(element => element.getClientRects().length);

            if (!focusable.length) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {

                event.preventDefault();
                last.focus();

            } else if (
                !event.shiftKey &&
                document.activeElement === last
            ) {

                event.preventDefault();
                first.focus();

            }

        }

    });

    voice.volume = 0.8;

    console.log("Strawberry House is ready.");

})();
