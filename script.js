
// ======================================
// SETTINGS
// ======================================

const PASSWORD = "yashica";
const STORAGE_KEY = "lj-strawberry-harvest-v1";


// ======================================
// 55 THINGS UNSAID
// Replace these with your own messages.
// ======================================

const messages = [

    /* 01 */ "appreciate กับสิ่งเล็ก ๆ เสมอ ๆ นะลูก แล้วจะสังเกตเห็นว่าหลายสิ่งที่หนูทำมันดีมาก ๆ แล้ว",

    /* 02 */ "แอลเจเก่ง แต่ไม่จำเป็นต้องเก่งทุกเวลา หรือเก่งขึ้นทุกวัน แค่ตั้งใจทำหน้าที่ของตัวเองให้ดีก็พอแล้วนะ",

    /* 03 */ "I hope you never forget how far you've come.",

    /* 04 */ "Not every day has to be productive.",

    /* 05 */ "Take your time. There's no need to rush.",

    /* 06 */ "I hope you always find something worth smiling about.",

    /* 07 */ "Small progress is still progress.",

    /* 08 */ "May the things you work hard for find their way to you.",

    /* 09 */ "You don't have to figure everything out today.",

    /* 10 */ "I hope your favourite moments become beautiful memories.",

    /* 11 */ "Give yourself credit for the little things.",

    /* 12 */ "Rest is just as important as moving forward.",

    /* 13 */ "I hope you meet people who make life feel lighter.",

    /* 14 */ "Keep doing the things that make you happy.",

    /* 15 */ "There is no perfect timeline for growing.",

    /* 16 */ "I hope you find comfort in the simplest things.",

    /* 17 */ "Your efforts matter, even when nobody sees them.",

    /* 18 */ "It's okay to change your mind.",

    /* 19 */ "May your days be filled with good music and good food.",

    /* 20 */ "I hope you get enough sleep tonight.",

    /* 21 */ "Some of the best things take time to grow.",

    /* 22 */ "Don't forget to celebrate your small victories.",

    /* 23 */ "I hope your future holds many unexpected joys.",

    /* 24 */ "You are allowed to have quiet days.",

    /* 25 */ "May you always have something to look forward to.",

    /* 26 */ "I hope your hard work brings you somewhere wonderful.",

    /* 27 */ "It's okay if today doesn't go according to plan.",

    /* 28 */ "Keep a little room in your life for surprises.",

    /* 29 */ "I hope you get to visit all the places you dream of.",

    /* 30 */ "May your favourite songs always find you at the right time.",

    /* 31 */ "There is beauty in being a work in progress.",

    /* 32 */ "I hope you get more reasons to laugh this year.",

    /* 33 */ "Be patient with yourself while you're learning.",

    /* 34 */ "You don't need to have all the answers.",

    /* 35 */ "I hope you have people you can always count on.",

    /* 36 */ "May your worries become a little smaller tomorrow.",

    /* 37 */ "Keep making memories worth remembering.",

    /* 38 */ "I hope you never stop being curious.",

    /* 39 */ "Ordinary moments can be special too.",

    /* 40 */ "May life surprise you in the best possible ways.",

    /* 41 */ "I hope you find courage when you need it most.",

    /* 42 */ "It's never too late to try something new.",

    /* 43 */ "I hope your dreams continue to grow with you.",

    /* 44 */ "Remember to enjoy the journey, not just the destination.",

    /* 45 */ "May you find happiness in your own way.",

    /* 46 */ "I hope the things you care about continue to inspire you.",

    /* 47 */ "Some days are simply meant for resting.",

    /* 48 */ "I hope you make time for the things you enjoy.",

    /* 49 */ "May you always find a reason to keep creating.",

    /* 50 */ "I hope the next chapter brings you good memories.",

    /* 51 */ "Thank you for being yourself.",

    /* 52 */ "Here's to everything you've accomplished so far.",

    /* 53 */ "Here's to everything that's still waiting for you.",

    /* 54 */ "I hope life treats you gently.",

    /* 55 */ "And finally, thank you for harvesting every little thing I wanted to say."

];


// ======================================
// ELEMENTS
// ======================================

const loginScreen = document.getElementById("loginScreen");
const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const errorMessage = document.getElementById("errorMessage");

const garden = document.getElementById("garden");
const strawberryGrid = document.getElementById("strawberryGrid");

const harvestCount = document.getElementById("harvestCount");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

const messageModal = document.getElementById("messageModal");
const messageNumber = document.getElementById("messageNumber");
const messageContent = document.getElementById("messageContent");

const closeModalButton = document.getElementById("closeModal");
const continueButton = document.getElementById("continueButton");

const completion = document.getElementById("completion");
const resetButton = document.getElementById("resetButton");

const music = document.getElementById("bgMusic");
const musicButton = document.getElementById("musicButton");
const musicText = document.getElementById("musicText");

let lastSelectedBerry = null;


// ======================================
// LOAD SAVED HARVEST
// ======================================

let harvested = new Set();

try {

    const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
    );

    if (Array.isArray(saved)) {

        harvested = new Set(
            saved.filter(index =>
                Number.isInteger(index) &&
                index >= 0 &&
                index < messages.length
            )
        );

    }

} catch (error) {

    harvested = new Set();

}


// ======================================
// PASSWORD
// ======================================

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const enteredPassword = passwordInput.value;

    if (enteredPassword === PASSWORD) {

        errorMessage.textContent = "";

        loginScreen.classList.add("hidden");
        garden.classList.remove("hidden");

        renderGarden();
        updateProgress();

        window.scrollTo(0, 0);

        // Music begins after the user's interaction.
        playMusic();

    } else {

        errorMessage.textContent =
            "Not quite! Remember, all lowercase and no spaces.";

        passwordInput.focus();
        passwordInput.select();

    }

});


// ======================================
// CREATE STRAWBERRIES
// ======================================

function renderGarden() {

    strawberryGrid.innerHTML = "";

    messages.forEach((message, index) => {

        const number = String(index + 1).padStart(2, "0");

        const berry = document.createElement("button");

        berry.type = "button";
        berry.className = "strawberry";

        berry.setAttribute(
            "aria-label",
            "Harvest strawberry " + number
        );

        if (harvested.has(index)) {
            berry.classList.add("harvested");
        }

        berry.innerHTML = `
            <div class="berry-graphic">

                <img
                    src="strawberry.png"
                    alt=""
                    draggable="false"
                    onerror="this.hidden=true; this.nextElementSibling.hidden=false;"
                >

                <span class="berry-fallback" hidden>
                    🍓
                </span>

                <span class="harvest-mark">
                    ✓
                </span>

            </div>

            <span class="berry-number">
                No. ${number}
            </span>

            <span class="berry-label">
                ${harvested.has(index) ? "Harvested" : "Pick me"}
            </span>
        `;

        berry.addEventListener("click", function() {

            harvestStrawberry(index, berry);

        });

        strawberryGrid.appendChild(berry);

    });

}


// ======================================
// HARVEST A STRAWBERRY
// ======================================

function harvestStrawberry(index, berry) {

    harvested.add(index);

    berry.classList.add("harvested");

    berry.querySelector(".berry-label").textContent =
        "Harvested";

    berry.setAttribute(
        "aria-label",
        "Read harvested strawberry " + (index + 1)
    );

    saveProgress();
    updateProgress();

    lastSelectedBerry = berry;

    openMessage(index);

}


// ======================================
// OPEN MESSAGE
// ======================================

function openMessage(index) {

    const number = String(index + 1).padStart(2, "0");

    messageNumber.textContent =
        "Strawberry No. " + number;

    messageContent.textContent = messages[index];

    messageModal.classList.remove("hidden");

    document.body.style.overflow = "hidden";

    closeModalButton.focus();

}


// ======================================
// CLOSE MESSAGE
// ======================================

function closeMessage() {

    messageModal.classList.add("hidden");

    document.body.style.overflow = "";

    if (lastSelectedBerry) {
        lastSelectedBerry.focus();
    }

}

closeModalButton.addEventListener("click", closeMessage);

continueButton.addEventListener("click", closeMessage);

messageModal.addEventListener("click", function(event) {

    if (event.target === messageModal) {
        closeMessage();
    }

});

document.addEventListener("keydown", function(event) {

    if (messageModal.classList.contains("hidden")) {
        return;
    }

    if (event.key === "Escape") {
        closeMessage();
    }

    // Keep keyboard focus inside the message popup.
    if (event.key === "Tab") {

        if (
            event.shiftKey &&
            document.activeElement === closeModalButton
        ) {

            event.preventDefault();
            continueButton.focus();

        } else if (
            !event.shiftKey &&
            document.activeElement === continueButton
        ) {

            event.preventDefault();
            closeModalButton.focus();

        }

    }

});


// ======================================
// UPDATE HARVEST PROGRESS
// ======================================

function updateProgress() {

    const total = messages.length;
    const picked = harvested.size;
    const percentage = (picked / total) * 100;

    harvestCount.textContent =
        picked + " / " + total;

    progressFill.style.width = percentage + "%";

    if (picked === 0) {

        progressText.textContent =
            "Your basket is waiting to be filled.";

    } else if (picked < 15) {

        progressText.textContent =
            "A little harvest has begun.";

    } else if (picked < 30) {

        progressText.textContent =
            "Your basket is slowly filling up.";

    } else if (picked < 45) {

        progressText.textContent =
            "More little things are waiting for you.";

    } else if (picked < total) {

        progressText.textContent =
            "Just a few strawberries left!";

    } else {

        progressText.textContent =
            "All 55 little things, finally said.";

    }

    completion.classList.toggle(
        "hidden",
        picked !== total
    );

}


// ======================================
// SAVE PROGRESS
// ======================================

function saveProgress() {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify([...harvested])
        );

    } catch (error) {

        console.warn("Harvest progress could not be saved.");

    }

}


// ======================================
// RESET GARDEN
// ======================================

resetButton.addEventListener("click", function() {

    const confirmed = window.confirm(
        "Would you like to plant all 55 strawberries again?"
    );

    if (!confirmed) return;

    harvested.clear();

    saveProgress();
    renderGarden();
    updateProgress();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ======================================
// BACKGROUND MUSIC
// ======================================

music.volume = 0.35;

async function playMusic() {

    try {

        await music.play();

    } catch (error) {

        musicText.textContent = "Play music";

        console.warn(
            "Music could not play. Check your MP3 file."
        );

    }

}

musicButton.addEventListener("click", function() {

    if (music.paused) {

        playMusic();

    } else {

        music.pause();

    }

});

music.addEventListener("play", function() {

    musicText.textContent = "Pause music";

});

music.addEventListener("pause", function() {

    musicText.textContent = "Play music";

});

music.addEventListener("error", function() {

    musicText.textContent = "Music unavailable";

});
