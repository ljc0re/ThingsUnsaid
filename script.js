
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

    /* 03 */ "พี่ดีใจที่ได้เจอแอลเจนะ🥳",

    /* 04 */ "ความตั้งใจของหนูมีคนมองเห็นและชื่นชมมันอยู่เสมอ (พี่คือหนึ่งใน 5486784 คนนั้น) ความพยายามของหนูมีความหมายทั้งหมด ถึงบางครั้งผลลัพธ์จะไม่ได้ออกมาอย่างที่หนูตั้งใจก็ไม่เป็นไรเลย",

    /* 05 */ "พี่เลือกซื้อกล้องให้เพราะอยากให้แอลเจได้เก็บบันทึกความทรงจำในชีวิตเอาไว้ เผื่อวันนึงจะได้ย้อนกลับมาดูว่าเคยผ่านอะไรมา ได้เจอใคร หรือมีความสุขกับอะไรบ้าง (และถ้ามีโอกาส พี่ก็อยากเห็นมุมมองของแอลเจผ่านกล้องตัวนั้นเหมือนกันน้า)",

    /* 06 */ "ขอให้ทุกเช้าของแอลเจเป็นการเริ่มต้นใหม่ที่ดีเสมอนะ",

    /* 07 */ "กินข้าวให้ตรงเวลานอนให้เต็มอิ่มนะลูก",

    /* 08 */ "ชอบทำสิ่งไหน ขอให้ได้ทำสิ่งนั้นนะ ขอให้ความสามารถของแอลเจพาไปอยู่ในที่ที่อยากอยู่ ไม่ว่าในอนาคตความฝันของหนูจะยังเหมือนเดิม หรืออาจจะเปลี่ยนไปแล้ว ขอให้หนูตั้งใจทำมันให้สำเร็จ พี่เอาใจช่วยเสมอ",

    /* 09 */ "ไม่ว่าแต่ละวันของแอลเจจะเป็นยังไง จะผิดหวังในตัวเองบ้าง จะเสียใจบ้างไม่เป็นไร ในวันที่อะไรก็ไม่เป็นใจ อยากให้รู้ไว้ว่ามันคือปกติของชีวิต มันจะทำให้หนูเก่งและเข้มแข็งขึ้น ขอให้หนูผ่านมันไปได้อย่างราบรื่นนะลูก",

    /* 10 */ "ขอให้หนูมีแฟนสวย ๆ หรือหล่อ ๆ (เอามาอวดพี่ด้วยนะ><)",

    /* 11 */ "Take your time ไม่ต้องรีบร้อน ไม่ต้องมีคำตอบให้กับทุกสิ่งในชีวิต let it be ลูก เกิดคนเดียวตายคนเดียว",

    /* 12 */ "รักตัวเองให้มาก ๆ ดูแลรักษาเอาตัวรอดเป็นยอดดี",

    /* 13 */ "เหนื่อยไหมลูก เหนื่อยก็พักนะ",

    /* 14 */ "ขอให้ได้เดบิวต์เร็ว ๆ นี้น้า เพราะยายคิดถึงจ้า",

    /* 15 */ "มีเรื่องดี ๆ อีกมากมายในชีวิตที่แอลเจยังไม่ได้พบเจอ หวังว่าลูกจะได้สนุกกับการค้นพบมันต่อ ๆ ไป",

    /* 16 */ "ตั้งใจเรียนเป็นเด็กดีของคุณพ่อคุณแม่น้า",

    /* 17 */ "ขอให้หนูมีวันหยุดพักผ่อนเยอะ ๆ ได้ตื่นสาย กินของอร่อย ไม่ต้องรีบไปไหน อยากให้หนูมีเวลาว่าง ออกไปเดินเล่นมองท้องฟ้า มีเวลาให้ตัวเองบ่อย ๆ",

    /* 18 */ "ขนฺตี ปรมํ ตโป ตีติกฺขา",

    /* 19 */ "เดินทางไปไหนมาไหนขอให้หนูปลอดภัย",

    /* 20 */ "ขอให้แอลเจเป็นคนที่มีเหตุผลและสติในการใช้ชีวิตมาก ๆ น้า",

    /* 21 */ "การเป็นตัวเองในแบบที่สบายใจมันสำคัญกว่าการเป็นคนที่สมบูรณ์แบบ อย่ากดดันตัวเองมากนะลูก วัยหนูเป็นวัยที่ต้องสนุกสนาน เต้นวะพวกเรา",

    /* 22 */ "Small progress is still progress!",

    /* 23 */ "ขอให้แอลเจไม่เจ็บไม่ป่วยนะลูก",

    /* 24 */ "เมื่อไหร่หนูจะมาเล่นทวิตล่ะ",

    /* 25 */ "ขอให้มีคนเข้าใจในความเป็นหนูเยอะ ๆ",

    /* 26 */ "ขอให้แอลเจสนุกกับการใช้ชีวิต และยังคงสนุกกับสิ่งที่รัก ถึงวันนึงมันจะกลายเป็นหน้าที่หรือความรับผิดชอบที่ต้องทำก็ตาม",

    /* 27 */ "อยากเห็นแอลเจบนเวทีอีกจังเลยยย",

    /* 28 */ "ขอให้แอลเจมีวินัยกับสิ่งที่สำคัญ ๆ แต่ก็ยืดหยุ่นกับสิ่งที่เราควบคุมไม่ได้ สบาย ๆ กับชีวิตนะ",

    /* 29 */ "พี่เชื่อในตัวหนูมาก ๆ และหนูก็ต้องเชื่อในตัวเองมาก ๆ เหมือนกันนะ",

    /* 30 */ "ขอให้หนูได้รับโอกาสดี ๆ เยอะ ๆ และอย่าลืมให้โอกาสตัวเองด้วยนะ",

    /* 31 */ "ไม่ต้องกลัวที่จะเริ่มต้นใหม่กับเรื่องอะไรก็ตามนะลูกเอ๋ย ลองทำมันให้หมดอะไรที่หนูอยากจะทำ",

    /* 32 */ "วันไหนแอลเจรู้สึกว่าทำอะไรได้ไม่ดีเท่าที่หวัง ลองนึกถึงเรื่องที่ตัวเองเคยทำสำเร็จดูนะ",

    /* 33 */ "สักวันนึงหนูจะย้อนกลับมามองตัวเองและภูมิใจมาก ๆ เหมือนกับที่พี่ภูมิใจในตัวหนูแน่นอน",

    /* 34 */ "ขอให้ได้ไปเที่ยวทุก ๆ ที่ที่หนูอยากไปเลยนะ",

    /* 35 */ "🕯️ถ้าจักรวาลมีจริง🕯️\n🕯️ถ้า manifest มีจริง🕯️\n🕯️ถ้าพระเยซูมีจริง🕯️\n🕯️ถ้าแก้วหน้าม้ามีจริง🕯️\nชาติหน้าพี่ขอเกิดเป็นอาม่าแท้ ๆ ของแอลเจ",

    /* 36 */ "มาอัพไอจีบ่อย ๆ นะลูก อวยพรวันเกิดเพื่อนเป็นสิบสตอรี่พี่ก็จะดู",

    /* 37 */ "อยากให้หนูมีคนที่สบายใจจะคุยด้วยได้ทั้งเรื่องสำคัญและเรื่องไร้สาระ",

    /* 38 */ "ขอให้ได้ค้นพบเพลงเพราะ ๆ อีกมากมาย🎶",

    /* 39 */ "หวังว่าหนูแอลจะยังคงมีความสุขกับเรื่องเล็ก ๆ ได้ แม้วันหนึ่งจะประสบความสำเร็จในเรื่องใหญ่ ๆ มากมายแล้วก็ตาม",

    /* 40 */ "ขอให้มีเรื่องเล่าสนุก ๆ เยอะ ๆ แล้วอย่าลืมมาเล่าให้พี่ฟังด้วยนะ",

    /* 41 */ "หวังว่าหนูจะมีวันธรรมดาอีกหลายวันที่จบลงด้วยความรู้สึกว่าวันนี้เป็นวันที่ดีจัง",

    /* 42 */ "อยากให้คิดไว้เสมอว่าทุกการเปลี่ยนแปลงในชีวิตกำลังพาแอลเจเข้าใกล้สิ่งที่ยิ่งใหญ่มากขึ้น ๆ แม้จะเป็นเพียงทีละนิดก็ตามนะ",

    /* 43 */ "ติดอยู่กับอดีตไปก็เสียดาย คิดถึงอนาคตไปก็กังวล อยู่กับปัจจุบันสิยั่งยืน",

    /* 44 */ "fact : พี่ให้แอลเจเป็นหลานรักอันดับ 3 รองจากหลานแท้ ๆ ของพี่",

    /* 45 */ "กลับไปดูคลิปแอลเจเมื่อไหร่ก็ยิ้มได้เสมอ ขอบคุณสำหรับช่วงเวลาดี ๆ ขอบคุณที่ตั้งใจร้องเพลงให้พี่ ๆ แฟนคลับฟังมาตลอดเลยนะ",

    /* 46 */ "ถ้าวันนึงมีคนถามว่าช่วงไหนของชีวิตที่มีความสุขที่สุด หวังว่าลูกจะมีคำตอบเยอะจนเลือกไม่ถูกเลยล่ะ",

    /* 47 */ "เติบโตสมวัยหัวใจแข็งแรงนะลูก",

    /* 48 */ "พี่อยากให้รู้ว่าพี่คอยดูหนูทำตามความฝันอยู่เสมอก็จริง แต่พี่ไม่ได้คาดหวังอะไรไปมากกว่าให้หนูมีความสุขนะ",

    /* 49 */ "ให้พี่เป็นยายแท้ ๆ ได้ยังน้ออ",

    /* 50 */ "พี่อยากอวดเฉย ๆ ว่าเว็บนี้พี่เขียนโค้ด ทำกราฟิกเองเลยนะ😋 เพื่อแอลเจนะลูกกกก",

    /* 51 */ "ถ้าพี่รวยพี่จะจ้างคอร์ติสไปแห่รถหน้าบ้านแอลเจ เพราะฉะนั้นเป็นกำลังใจให้พี่ทำงานหาเงินด้วยนะ",

    /* 52 */ "สมาธิสั้นกำเริบยัง อีกนิดเดียวลูก",

    /* 53 */ "ขอให้หนูมีแฟนคลับเป็นล้านนนนนนนเลยล่ะ",

    /* 54 */ "ผ่านมา 1 ปีที่พี่ได้รู้จักแอลเจทำให้พี่มี goal เพิ่มขึ้นมาอีก 1 อย่างคือพี่จะไปตะโกน LeBronnn Jamesss ในงานเดบิวต์หนูสักวันแน่นอน",

    /* 55 */ "Yayyyy thank you for harvesting all 55 things P Kaopun wanted to say มีความสุขในทุกวันนะลูกนะ"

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
            "Harvest  " + number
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
