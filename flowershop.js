
(function () {

    "use strict";

    // ==================================
    // FLOWER DATA
    // ==================================

    const flowers = [
        {
            name: "Yellow Rose",
            meaning: "Friendship",
            wish: "ทุกช่วงเวลาการเติบโตของแอลเจจะรายล้อมไปด้วยมิตรภาพที่ดีและผู้คนที่จริงใจน้า",
            image: "./flowers/yellow-rose.png"
        },
        {
            name: "Alstroemeria",
            meaning: "Support",
            wish: "ทุกเส้นทางที่แอลเจเลือกเดินจะมีกำลังใจและแรงสนับสนุนที่ดีอยู่เสมอเลย",
            image: "./flowers/alstroemeria.png"
        },
        {
            name: "White Lily",
            meaning: "Sincerity",
            wish: "ความจริงใจที่แอลเจมอบให้คนรอบตัวจะย้อนกลับมาหาแอลเจในรูปแบบของสิ่งดี ๆ นะ",
            image: "./flowers/white-lily.png"
        },
        {
            name: "White Tulip",
            meaning: "New beginnings",
            wish: "หวังว่าทุกการเริ่มต้นใหม่จะเป็นโอกาสในการค้นพบเรื่องราวที่ดีกว่าเดิมสิบเท่า",
            image: "./flowers/white-tulip.png"
        },
        {
            name: "Sunflower",
            meaning: "Confidence",
            wish: "อย่าลืมว่าแสงสว่างในตัวหนูเองมีคุณค่าถึงวันนั้นจะเป็นวันที่ท้องฟ้าไม่สดใส",
            image: "./flowers/sunflower.png"
        },
        {
            name: "Hydrangea",
            meaning: "Gratitude",
            wish: "ขอบคุณสำหรับทุกความตั้งใจ และความสุขที่แอลเจได้แบ่งปันให้กับคนมากมาย",
            image: "./flowers/hydrangea.png"
        },
        {
            name: "Pink Carnation",
            meaning: "Thoughtfulness",
            wish: "ขอให้แอลเจได้รับความใส่ใจแม้ในรายละเอียดเล็ก ๆ ที่คนอาจมองข้ามไป",
            image: "./flowers/pink-carnation.png"
        },
        {
            name: "Gerbera",
            meaning: "Joy",
            wish: "ความสุขจะเกิดขึ้นได้จากเรื่องธรรมดา และขอให้แอลเจมีเหตุผลที่จะทำให้ยิ้มได้ในทุก ๆ วัน",
            image: "./flowers/gerbera.png"
        },
        {
            name: "Daisy",
            meaning: "Honesty",
            wish: "ขอให้แอลเจเติบโตอย่างเป็นตัวเองโดยไม่ต้องเปลี่ยนแปลงตัวตนเพื่อให้ตรงกับความคาดหวังของใครนะลูก",
            image: "./flowers/daisy.png"
        },
        {
            name: "Baby Blue",
            meaning: "Peace",
            wish: "ท่ามกลางความวุ่นวายของโลกใบนี้ แอลเจจะยังมีพื้นที่ที่สามารถพักและใช้ชีวิตในแบบของตัวเองได้เสมอ",
            image: "./flowers/baby-blue.png"
        }
    ];


    // ==================================
    // WRAPPING PAPER
    // ==================================

    const colors = [
        {
            name: "Pink",
            color: "#fff3f4",
            image: "./wraps/wrap-pink.png"
        },
        {
            name: "Cream",
            color: "#e8d4ae",
            image: "./wraps/wrap-cream.png"
        },
        {
            name: "Sage",
            color: "#a5b58b",
            image: "./wraps/wrap-sage.png"
        },
        {
            name: "Blue",
            color: "#d5e5eb",
            image: "./wraps/wrap-blue.png"
        },
        {
            name: "Lavender",
            color: "#f4e6ff",
            image: "./wraps/wrap-lavender.png"
        }
    ];


    // ==================================
    // HTML ELEMENTS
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


    // ==================================
    // CHECK HTML ELEMENTS
    // ==================================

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
        console.warn(
            "Flower shop missing HTML elements:",
            missingIds
        );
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

            button.setAttribute(
                "aria-pressed",
                String(selected)
            );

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


    // ==================================
    // SELECT / DESELECT FLOWERS
    // ==================================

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
    const group = document.createElementNS(SVG_NS, "g");

    const flowerHeight = width;
    const stemTop = topY + flowerHeight * 0.5;

    // All stems gather inside the wrapping paper
    const stemEndX = 160;
    const stemEndY = 170;

    // STEM
    const stem = document.createElementNS(SVG_NS, "path");

    stem.setAttribute(
        "d",
        `M ${centerX} ${stemTop}
         Q ${centerX} ${stemTop + 45}
         ${stemEndX} ${stemEndY}`
    );

    stem.setAttribute("stroke", "#788563");
    stem.setAttribute("stroke-width", "3");
    stem.setAttribute("stroke-linecap", "round");
    stem.setAttribute("fill", "none");

    group.appendChild(stem);

    // FLOWER HEAD
    const image = document.createElementNS(SVG_NS, "image");

    image.setAttribute("href", flowers[flowerIndex].image);
    image.setAttribute("x", centerX - width / 2);
    image.setAttribute("y", topY);
    image.setAttribute("width", width);
    image.setAttribute("height", flowerHeight);
    image.setAttribute("preserveAspectRatio", "xMidYMid meet");

    image.setAttribute(
        "transform",
        `rotate(${rotation} ${centerX} ${stemTop})`
    );

    group.appendChild(image);

    return group;
}

    // ==================================
    // BOUQUET ARRANGEMENT
    // ==================================

    function renderBouquet() {

        
/* BACK ROW */

backFlowers.forEach((flowerIndex, index) => {

    const offset = index - (backFlowers.length - 1) / 2;

    const spacing = backFlowers.length > 3 ? 36 : 45;

    const x = 160 + offset * spacing;
    const y = 8 + Math.abs(offset) * 9;

    const width = 65;
    const height = 185;
    const rotation = offset * 7;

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


/* FRONT ROW */

frontFlowers.forEach((flowerIndex, index) => {

    const offset = index - (frontFlowers.length - 1) / 2;

    const spacing = frontFlowers.length > 3 ? 32 : 40;

    const x = 160 + offset * spacing;
    const y = 22 + Math.abs(offset) * 5;

    const width = 65;
    const height = 150;
    const rotation = offset * 5;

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

        const backFlowers = selectedFlowers.filter(
            (_, index) => index % 2 === 0
        );

        const frontFlowers = selectedFlowers.filter(
            (_, index) => index % 2 === 1
        );


        // BACK ROW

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


        // FRONT ROW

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


        // UPDATE WRAPPING PAPER

        const currentWrap = colors.find(
            item => item.color === selectedColor
        );

        if (currentWrap) {

            wrappingPaper.setAttribute(
                "href",
                currentWrap.image
            );

        }


        // EMPTY BOUQUET TEXT

        emptyText.style.display =
            selectedFlowers.length === 0 ? "" : "none";


        // FLOWER COUNTER

        flowerCount.textContent =
            selectedFlowers.length +
            " / " +
            flowers.length +
            " flowers selected";


        // ENABLE / DISABLE BUTTON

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

            const active =
                selectedColor === item.color;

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
                    ${flower.wish}
                </p>
            `;

            receiptItems.appendChild(item);

        });

        receiptCount.textContent =
            selectedFlowers.length;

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
        renderWrapColors();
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
        renderWrapColors();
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
