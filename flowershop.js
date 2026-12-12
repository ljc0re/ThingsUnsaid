
// ======================================
// IN FULL BLOOM — FLOWER SHOP
// ======================================

(function () {

    "use strict";


const flowers = [
    {
        name: "Yellow Rose",
        meaning: "Friendship",
        wish: "ขอให้ทุกช่วงเวลาของการเติบโตของแอลเจ รายล้อมไปด้วยมิตรภาพที่ดีและผู้คนที่จริงใจ",
        image: "./flowers/yellow-rose.png"
    },
    {
        name: "Alstroemeria",
        meaning: "Support",
        wish: "ขอให้ทุกเส้นทางที่แอลเจเลือกเดิน มีกำลังใจและแรงสนับสนุนที่ดีอยู่เสมอ",
        image: "./flowers/alstroemeria.png"
    },
    {
        name: "White Lily",
        meaning: "Sincerity",
        wish: "ขอให้ความจริงใจที่แอลเจมอบให้โลกใบนี้ ย้อนกลับมาหาแอลเจในรูปแบบของสิ่งดี ๆ",
        image: "./flowers/white-lily.png"
    },
    {
        name: "White Tulip",
        meaning: "New beginnings",
        wish: "ขอให้ทุกการเริ่มต้นใหม่เป็นโอกาสในการค้นพบเรื่องราวที่งดงามกว่าเดิม",
        image: "./flowers/white-tulip.png"
    },
    {
        name: "Sunflower",
        meaning: "Confidence",
        wish: "ขอให้แอลเจไม่ลืมว่าแสงสว่างในตัวเองมีคุณค่า แม้ในวันที่ท้องฟ้าไม่สดใส",
        image: "./flowers/sunflower.png"
    },
    {
        name: "Hydrangea",
        meaning: "Gratitude",
        wish: "ขอบคุณสำหรับทุกความตั้งใจ และความสุขที่แอลเจได้แบ่งปันให้กับผู้คนมากมาย",
        image: "./flowers/hydrangea.png"
    },
    {
        name: "Pink Carnation",
        meaning: "Thoughtfulness",
        wish: "ขอให้แอลเจได้รับความใส่ใจที่อ่อนโยน แม้ในรายละเอียดเล็ก ๆ ที่บางคนอาจมองข้าม",
        image: "./flowers/pink-carnation.png"
    },
    {
        name: "Gerbera",
        meaning: "Joy",
        wish: "ขอให้ความสุขเกิดขึ้นได้จากเรื่องธรรมดา และขอให้แอลเจมีเหตุผลที่จะยิ้มได้ในทุก ๆ วัน",
        image: "./flowers/gerbera.png"
    },
    {
        name: "Daisy",
        meaning: "Honesty",
        wish: "ขอให้แอลเจเติบโตอย่างเป็นตัวเอง โดยไม่ต้องเปลี่ยนแปลงตัวตนเพื่อให้ตรงกับความคาดหวังของใคร",
        image: "./flowers/daisy.png"
    },
    {
        name: "Baby Blue",
        meaning: "Peace",
        wish: "ขอให้ท่ามกลางความวุ่นวายของโลก แอลเจยังมีพื้นที่ที่สามารถพักใจและใช้ชีวิตในจังหวะของตัวเองได้เสมอ",
        image: "./flowers/baby-blue.png"
    }
];

const colors = [
    { name: "Pink", color: "#fff3f4" },
    { name: "Cream", color: "#e8d4ae" },
    { name: "Sage", color: "#a5b58b" },
    { name: "Blue", color: "#d5e5eb" },
    { name: "Lavender", color: "#f4e6ff" }
];
    // ==================================
    // ELEMENTS
    // ==================================

    const get = id => document.getElementById(id);

    const openButton = get("openFlowerShop");
    const backButton = get("backToGarden");

    const garden = get("garden");
    const shop = get("flowerShopScreen");

    const flowerGrid = get("flowerGrid");
    const wrapColors = get("wrapColors");

    const backRow = get("backFlowerRow");
    const frontRow = get("frontFlowerRow");

    const wrappingPaper = get("wrappingPaper");
    const emptyText = get("emptyBouquetText");

    const flowerCount = get("flowerCount");
    const finishButton = get("finishBouquet");
    const clearButton = get("clearFlowers");

    const controls = get("floristControls");
    const receipt = get("floristReceipt");

    const receiptItems = get("receiptItems");
    const receiptCount = get("receiptFlowerCount");

    const editButton = get("editBouquet");
    const newButton = get("newBouquet");

    const requiredIds = [
        "openFlowerShop",
        "backToGarden",
        "garden",
        "flowerShopScreen",
        "flowerGrid",
        "wrapColors",
        "backFlowerRow",
        "frontFlowerRow",
        "wrappingPaper",
        "emptyBouquetText",
        "flowerCount",
        "finishBouquet",
        "clearFlowers",
        "floristControls",
        "floristReceipt",
        "receiptItems",
        "receiptFlowerCount",
        "editBouquet",
        "newBouquet"
    ];

    const missingIds = requiredIds.filter(id => !get(id));

    if (missingIds.length) {
        console.warn("Flower shop missing HTML elements:", missingIds);
        return;
    }

    // ==================================
    // STATE
    // ==================================

    let selectedFlowers = [];
    let selectedColor = "#fff3f4";
    let gardenScrollPosition = 0;

    const SVG_NS = "http://www.w3.org/2000/svg";

    // ==================================
    // OPEN FLOWER SHOP
    // ==================================

    openButton.addEventListener("click", function () {

        gardenScrollPosition = window.scrollY;

        garden.classList.add("hidden");
        shop.hidden = false;

        renderFlowerOptions();
        renderWrapColors();
        renderBouquet();

        window.scrollTo(0, 0);

    });

    // ==================================
    // BACK TO GARDEN
    // ==================================

    backButton.addEventListener("click", function () {

        shop.hidden = true;
        garden.classList.remove("hidden");

        window.scrollTo(0, gardenScrollPosition);

    });

    // ==================================
    // FLOWER SELECTION
    // ==================================

    function renderFlowerOptions() {

        flowerGrid.innerHTML = "";

        flowers.forEach((flower, index) => {

            const selected = selectedFlowers.includes(index);

            const button = document.createElement("button");

            button.type = "button";

            button.className =
                "flower-option" + (selected ? " selected" : "");

            button.setAttribute("aria-pressed", String(selected));

            button.innerHTML = `
                <img
                    class="flower-thumbnail"
                    src="${flower.image}"
                    alt=""
                >

                <span class="flower-info">

                    <span class="flower-name">
                        ${flower.name}
                    </span>

                    <span class="flower-meaning">
                        ${flower.meaning}
                    </span>

                </span>

                <span class="flower-status">
                    ${selected ? "✓" : "+"}
                </span>
            `;

            button.addEventListener("click", function () {
                toggleFlower(index);
            });

            flowerGrid.appendChild(button);

        });

    }

    function toggleFlower(index) {

        if (selectedFlowers.includes(index)) {

            selectedFlowers = selectedFlowers.filter(
                item => item !== index
            );

        } else {

            selectedFlowers.push(index);

        }

        renderFlowerOptions();
        renderBouquet();

    }

    // ==================================
    // CREATE FLOWER PNG
    // ==================================

    function createFlowerImage(
        flowerIndex,
        centerX,
        topY,
        width,
        height,
        rotation
    ) {

        const image = document.createElementNS(
            SVG_NS,
            "image"
        );

        image.setAttribute("href", flowers[flowerIndex].image);

        image.setAttribute("x", centerX - width / 2);
        image.setAttribute("y", topY);
        image.setAttribute("width", width);
        image.setAttribute("height", height);

        image.setAttribute(
            "preserveAspectRatio",
            "xMidYMin meet"
        );

        image.setAttribute(
            "transform",
            `rotate(${rotation} ${centerX} ${topY + height})`
        );

        return image;

    }

    // ==================================
    // TWO-ROW BOUQUET ARRANGEMENT
    // ==================================

    function renderBouquet() {

        backRow.innerHTML = "";
        frontRow.innerHTML = "";

        const backFlowers = selectedFlowers.filter(
            (_, index) => index % 2 === 0
        );

        const frontFlowers = selectedFlowers.filter(
            (_, index) => index % 2 === 1
        );

        // BACK ROW — HIGHER FLOWERS

        backFlowers.forEach((flowerIndex, index) => {

            const offset =
                index - (backFlowers.length - 1) / 2;

            const x = 160 + offset * 38;
            const y = 10 + Math.abs(offset) * 5;

            const width = 65;
            const height = 185;
            const rotation = offset * 5;

            backRow.appendChild(
                createFlowerImage(
                    flowerIndex,
                    x,
                    y,
                    width,
                    height,
                    rotation
                )
            );

        });

        // FRONT ROW — LOWER FLOWERS

        frontFlowers.forEach((flowerIndex, index) => {

            const offset =
                index - (frontFlowers.length - 1) / 2;

            const x = 160 + offset * 35;
            const y = 55 + Math.abs(offset) * 3;

            const width = 70;
            const height = 140;
            const rotation = offset * 4;

            frontRow.appendChild(
                createFlowerImage(
                    flowerIndex,
                    x,
                    y,
                    width,
                    height,
                    rotation
                )
            );

        });


// ======================================
// IN FULL BLOOM — FLOWER SHOP
// ======================================

(function () {

    "use strict";

const flowers = [
    { name: "Yellow Rose", meaning: "Friendship", image: "./flowers/yellow-rose.png" },
    { name: "Alstroemeria", meaning: "Support", image: "./flowers/alstroemeria.png" },
    { name: "White Lily", meaning: "Sincerity", image: "./flowers/white-lily.png" },
    { name: "White Tulip", meaning: "New beginnings", image: "./flowers/white-tulip.png" },
    { name: "Sunflower", meaning: "Confidence", image: "./flowers/sunflower.png" },
    { name: "Hydrangea", meaning: "Gratitude", image: "./flowers/hydrangea.png" },
    { name: "Pink Carnation", meaning: "Thoughtfulness", image: "./flowers/pink-carnation.png" },
    { name: "Gerbera", meaning: "Joy", image: "./flowers/gerbera.png" },
    { name: "Daisy", meaning: "Honesty", image: "./flowers/daisy.png" },
    { name: "Baby Blue", meaning: "Peace", image: "./flowers/baby-blue.png" }
];

const colors = [
    { name: "Pink", color: "#fff3f4" },
    { name: "Cream", color: "#e8d4ae" },
    { name: "Sage", color: "#a5b58b" },
    { name: "Blue", color: "#d5e5eb" },
    { name: "Lavender", color: "#f4e6ff" }
];
    // ==================================
    // ELEMENTS
    // ==================================

    const get = id => document.getElementById(id);

    const openButton = get("openFlowerShop");
    const backButton = get("backToGarden");

    const garden = get("garden");
    const shop = get("flowerShopScreen");

    const flowerGrid = get("flowerGrid");
    const wrapColors = get("wrapColors");

    const backRow = get("backFlowerRow");
    const frontRow = get("frontFlowerRow");

    const wrappingPaper = get("wrappingPaper");
    const emptyText = get("emptyBouquetText");

    const flowerCount = get("flowerCount");
    const finishButton = get("finishBouquet");
    const clearButton = get("clearFlowers");

    const controls = get("floristControls");
    const receipt = get("floristReceipt");

    const receiptItems = get("receiptItems");
    const receiptCount = get("receiptFlowerCount");

    const editButton = get("editBouquet");
    const newButton = get("newBouquet");

    const requiredIds = [
        "openFlowerShop",
        "backToGarden",
        "garden",
        "flowerShopScreen",
        "flowerGrid",
        "wrapColors",
        "backFlowerRow",
        "frontFlowerRow",
        "wrappingPaper",
        "emptyBouquetText",
        "flowerCount",
        "finishBouquet",
        "clearFlowers",
        "floristControls",
        "floristReceipt",
        "receiptItems",
        "receiptFlowerCount",
        "editBouquet",
        "newBouquet"
    ];

    const missingIds = requiredIds.filter(id => !get(id));

    if (missingIds.length) {
        console.warn("Flower shop missing HTML elements:", missingIds);
        return;
    }

    // ==================================
    // STATE
    // ==================================

    let selectedFlowers = [];
    let selectedColor = "#fff3f4";;
    let gardenScrollPosition = 0;

    const SVG_NS = "http://www.w3.org/2000/svg";

    // ==================================
    // OPEN FLOWER SHOP
    // ==================================

    openButton.addEventListener("click", function () {

        gardenScrollPosition = window.scrollY;

        garden.classList.add("hidden");
        shop.hidden = false;

        renderFlowerOptions();
        renderWrapColors();
        renderBouquet();

        window.scrollTo(0, 0);

    });

    // ==================================
    // BACK TO GARDEN
    // ==================================

    backButton.addEventListener("click", function () {

        shop.hidden = true;
        garden.classList.remove("hidden");

        window.scrollTo(0, gardenScrollPosition);

    });

    // ==================================
    // FLOWER SELECTION
    // ==================================

    function renderFlowerOptions() {

        flowerGrid.innerHTML = "";

        flowers.forEach((flower, index) => {

            const selected = selectedFlowers.includes(index);

            const button = document.createElement("button");

            button.type = "button";

            button.className =
                "flower-option" + (selected ? " selected" : "");

            button.setAttribute("aria-pressed", String(selected));

            button.innerHTML = `
                <img
                    class="flower-thumbnail"
                    src="${flower.image}"
                    alt=""
                >

                <span class="flower-info">

                    <span class="flower-name">
                        ${flower.name}
                    </span>

                    <span class="flower-meaning">
                        ${flower.meaning}
                    </span>

                </span>

                <span class="flower-status">
                    ${selected ? "✓" : "+"}
                </span>
            `;

            button.addEventListener("click", function () {
                toggleFlower(index);
            });

            flowerGrid.appendChild(button);

        });

    }

    function toggleFlower(index) {

        if (selectedFlowers.includes(index)) {

            selectedFlowers = selectedFlowers.filter(
                item => item !== index
            );

        } else {

            selectedFlowers.push(index);

        }

        renderFlowerOptions();
        renderBouquet();

    }

    // ==================================
    // CREATE FLOWER PNG
    // ==================================

    function createFlowerImage(
        flowerIndex,
        centerX,
        topY,
        width,
        height,
        rotation
    ) {

        const image = document.createElementNS(
            SVG_NS,
            "image"
        );

        image.setAttribute("href", flowers[flowerIndex].image);

        image.setAttribute("x", centerX - width / 2);
        image.setAttribute("y", topY);
        image.setAttribute("width", width);
        image.setAttribute("height", height);

        image.setAttribute(
            "preserveAspectRatio",
            "xMidYMin meet"
        );

        image.setAttribute(
            "transform",
            `rotate(${rotation} ${centerX} ${topY + height})`
        );

        return image;

    }

    // ==================================
    // TWO-ROW BOUQUET ARRANGEMENT
    // ==================================

    function renderBouquet() {

        backRow.innerHTML = "";
        frontRow.innerHTML = "";

        const backFlowers = selectedFlowers.filter(
            (_, index) => index % 2 === 0
        );

        const frontFlowers = selectedFlowers.filter(
            (_, index) => index % 2 === 1
        );

        // BACK ROW — HIGHER FLOWERS

        backFlowers.forEach((flowerIndex, index) => {

            const offset =
                index - (backFlowers.length - 1) / 2;

            const x = 160 + offset * 38;
            const y = 10 + Math.abs(offset) * 5;

            const width = 65;
            const height = 185;
            const rotation = offset * 5;

            backRow.appendChild(
                createFlowerImage(
                    flowerIndex,
                    x,
                    y,
                    width,
                    height,
                    rotation
                )
            );

        });

        // FRONT ROW — LOWER FLOWERS

        frontFlowers.forEach((flowerIndex, index) => {

            const offset =
                index - (frontFlowers.length - 1) / 2;

            const x = 160 + offset * 35;
            const y = 55 + Math.abs(offset) * 3;

            const width = 70;
            const height = 140;
            const rotation = offset * 4;

            frontRow.appendChild(
                createFlowerImage(
                    flowerIndex,
                    x,
                    y,
                    width,
                    height,
                    rotation
                )
            );

        });

const wrapImages = {
    "#fff3f4": "./wraps/wrap-pink.png",
    "#e8d4ae": "./wraps/wrap-cream.png",
    "#a5b58b": "./wraps/wrap-sage.png",
    "#d5e5eb": "./wraps/wrap-blue.png",
    "#f4e6ff": "./wraps/wrap-lavender.png"
};

wrappingPaper.setAttribute(
    "href",
    wrapImages[selectedColor]
);

        emptyText.style.display =
            selectedFlowers.length === 0 ? "" : "none";

        flowerCount.textContent =
            selectedFlowers.length +
            " / " +
            flowers.length +
            " flowers selected";

        finishButton.disabled =
            selectedFlowers.length === 0;

    }

    // ==================================
    // WRAPPING PAPER COLORS
    // ==================================

    function renderWrapColors() {

        wrapColors.innerHTML = "";

        colors.forEach(item => {

            const button = document.createElement("button");

            button.type = "button";

            const active = selectedColor === item.color;

            button.className =
                "wrap-color" + (active ? " selected" : "");

            button.style.backgroundColor = item.color;

            button.textContent = active ? "✓" : "";

            button.setAttribute(
                "aria-label",
                item.name + " wrapping paper"
            );

            button.setAttribute(
                "aria-pressed",
                String(active)
            );

            button.addEventListener("click", function () {

                selectedColor = item.color;

                renderWrapColors();
                renderBouquet();

            });

            wrapColors.appendChild(button);

        });

    }

    // ==================================
    // FLORIST RECEIPT
    // ==================================


function generateReceipt() {

    receiptItems.innerHTML = "";

    selectedFlowers.forEach(index => {

        const flower = flowers[index];

        const item = document.createElement("div");

        item.className = "receipt-flower";

        item.innerHTML = `
            <div class="receipt-flower-header">
                <span class="receipt-flower-name">
                    ${flower.name}
                </span>

                <span class="receipt-flower-meaning">
                    ${flower.meaning}
                </span>
            </div>

            <p class="receipt-flower-wish">
                ${flower.wish || ""}
            </p>
        `;

        receiptItems.appendChild(item);

    });

    receiptCount.textContent = selectedFlowers.length;

}

    // ==================================
    // WRAP MY BOUQUET
    // ==================================

    finishButton.addEventListener("click", function () {

        if (!selectedFlowers.length) return;

        generateReceipt();

        controls.hidden = true;
        receipt.hidden = false;

        receipt.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

    });

    // ==================================
    // EDIT BOUQUET
    // ==================================

    editButton.addEventListener("click", function () {

        receipt.hidden = true;
        controls.hidden = false;

        renderFlowerOptions();
        renderBouquet();

    });

    // ==================================
    // CLEAR FLOWERS
    // ==================================

    clearButton.addEventListener("click", function () {

        selectedFlowers = [];

        renderFlowerOptions();
        renderBouquet();

    });

    // ==================================
    // ARRANGE ANOTHER BOUQUET
    // ==================================

    newButton.addEventListener("click", function () {

        selectedFlowers = [];

        receipt.hidden = true;
        controls.hidden = false;

        renderFlowerOptions();
        renderBouquet();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    // ==================================
    // INITIALIZE
    // ==================================

    renderFlowerOptions();
    renderWrapColors();
    renderBouquet();

})();
        
        emptyText.style.display =
            selectedFlowers.length === 0 ? "" : "none";

        flowerCount.textContent =
            selectedFlowers.length +
            " / " +
            flowers.length +
            " flowers selected";

        finishButton.disabled =
            selectedFlowers.length === 0;

    }

    // ==================================
    // WRAPPING PAPER COLORS
    // ==================================

    function renderWrapColors() {

        wrapColors.innerHTML = "";

        colors.forEach(item => {

            const button = document.createElement("button");

            button.type = "button";

            const active = selectedColor === item.color;

            button.className =
                "wrap-color" + (active ? " selected" : "");

            button.style.backgroundColor = item.color;

            button.textContent = active ? "✓" : "";

            button.setAttribute(
                "aria-label",
                item.name + " wrapping paper"
            );

            button.setAttribute(
                "aria-pressed",
                String(active)
            );

            button.addEventListener("click", function () {

                selectedColor = item.color;

                renderWrapColors();
                renderBouquet();

            });

            wrapColors.appendChild(button);

        });

    }

    // ==================================
    // FLORIST RECEIPT
    // ==================================

    function generateReceipt() {

        receiptItems.innerHTML = "";

        selectedFlowers.forEach(index => {

            const flower = flowers[index];

            const item = document.createElement("div");

            item.className = "receipt-item";

            const name = document.createElement("span");
            const meaning = document.createElement("span");

            name.textContent = flower.name;
            meaning.textContent = flower.meaning;

            item.appendChild(name);
            item.appendChild(meaning);

            receiptItems.appendChild(item);

        });

        receiptCount.textContent = selectedFlowers.length;

    }

    // ==================================
    // WRAP MY BOUQUET
    // ==================================

    finishButton.addEventListener("click", function () {

        if (!selectedFlowers.length) return;

        generateReceipt();

        controls.hidden = true;
        receipt.hidden = false;

        receipt.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

    });

    // ==================================
    // EDIT BOUQUET
    // ==================================

    editButton.addEventListener("click", function () {

        receipt.hidden = true;
        controls.hidden = false;

        renderFlowerOptions();
        renderBouquet();

    });

    // ==================================
    // CLEAR FLOWERS
    // ==================================

    clearButton.addEventListener("click", function () {

        selectedFlowers = [];

        renderFlowerOptions();
        renderBouquet();

    });

    // ==================================
    // ARRANGE ANOTHER BOUQUET
    // ==================================

    newButton.addEventListener("click", function () {

        selectedFlowers = [];

        receipt.hidden = true;
        controls.hidden = false;

        renderFlowerOptions();
        renderBouquet();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    // ==================================
    // INITIALIZE
    // ==================================

    renderFlowerOptions();
    renderWrapColors();
    renderBouquet();

})();
