/* =========================================
   STRAWBERRY VILLAGE
   EMAIL NOTIFICATIONS
========================================= */

(function () {

    const SERVICE_ID = "service_ttmm40u";
    const TEMPLATE_ID = "template_m44ft5g";
    const PUBLIC_KEY = "LCmHWLI1ofLLB4com";

    const CONSENT_KEY = "berry_notification_consent";

    const events = {
        visit: {
            title: "A visitor has arrived!",
            details: "Someone opened Strawberry Village."
        },

        login: {
            title: "The garden is unlocked!",
            details: "Someone successfully entered the garden."
        },

        complete: {
            title: "All 55 strawberries harvested!",
            details: "Someone completed the strawberry garden."
        }
    };

    let queue = Promise.resolve();
    const pending = new Set();

    window.sendBerryNotification = function (type) {

        if (!events[type]) return;

        if (
            sessionStorage.getItem(CONSENT_KEY) !== "yes"
        ) return;

        const key = "berry_notification_" + type;

        if (sessionStorage.getItem(key)) return;
        if (pending.has(type)) return;

        pending.add(type);

        queue = queue.then(async function () {

            try {

                if (
                    sessionStorage.getItem(CONSENT_KEY)
                    !== "yes"
                ) return;

                if (!window.emailjs) return;

                await emailjs.send(
                    SERVICE_ID,
                    TEMPLATE_ID,
                    {
                        event: events[type].title,
                        details: events[type].details,
                        time: new Date().toLocaleString(
                            "en-GB",
                            {
                                timeZone: "Asia/Bangkok"
                            }
                        ) + " (GMT+7)"
                    },
                    {
                        publicKey: PUBLIC_KEY,
                        blockHeadless: true
                    }
                );

                sessionStorage.setItem(key, "sent");

                console.log(
                    "Berry notification sent:",
                    type
                );

            } catch (error) {

                console.warn(
                    "Berry notification failed:",
                    error
                );

            } finally {

                pending.delete(type);

                await new Promise(
                    resolve => setTimeout(resolve, 1200)
                );

            }

        });

    };

    function setupConsent() {

        const checkbox = document.getElementById(
            "berryNotificationConsent"
        );

        if (!checkbox) return;

        checkbox.checked =
            sessionStorage.getItem(CONSENT_KEY) === "yes";

        checkbox.addEventListener("change", function () {

            sessionStorage.setItem(
                CONSENT_KEY,
                checkbox.checked ? "yes" : "no"
            );

            if (checkbox.checked) {

                window.sendBerryNotification("visit");

            }

        });

        if (checkbox.checked) {

            window.sendBerryNotification("visit");

        }

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            setupConsent
        );

    } else {

        setupConsent();

    }

})();
