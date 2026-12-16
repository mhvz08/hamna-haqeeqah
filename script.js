/* ==============================
   1. LUXURY ENVELOPE OPENING
============================== */

const openButton = document.getElementById("openInvitation");
const openingScreen = document.getElementById("opening");
const mainInvitation = document.getElementById("mainInvitation");
const invitationCard = document.getElementById("invitationCard");
const backgroundNasheed = document.getElementById("backgroundNasheed");

openButton.addEventListener("click", function () {
backgroundNasheed.play().catch(error => {
    console.log("Audio could not start:", error);
});
    invitationCard.classList.add("open");

    openButton.disabled = true;

    setTimeout(function () {

        openingScreen.style.display = "none";

        mainInvitation.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 2000);

});

/* ==============================
   2. COUNTDOWN TIMER
============================== */

const ceremonyDate = new Date("2026-12-23T14:00:00+05:30").getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const difference = ceremonyDate - now;

    if (difference <= 0) {

        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (difference % (1000 * 60)) / 1000
    );

    document.getElementById("days").textContent = String(days).padStart(2, "0");

    document.getElementById("hours").textContent = String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");

}

updateCountdown();

setInterval(updateCountdown, 1000);


/* ==============================
   3. GOOGLE MAPS DIRECTIONS
============================== */

const locationButton = document.getElementById("locationButton");

locationButton.addEventListener("click", function () {

    const venue = "Mehfil Farm House, Mamatha Road, beside Nayara Petrol Bunk";

    const mapURL =
        "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(venue);

    window.open(mapURL, "_blank");

});


/* ==============================
   4. WHATSAPP RSVP
============================== */

const rsvpForm = document.getElementById("rsvpForm");

const rsvpMessage = document.getElementById("rsvpMessage");

rsvpForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const guestName = document.getElementById("guestName").value.trim();

    const guestCount = document.getElementById("guestCount").value;

    if (!guestName || !guestCount || Number(guestCount) < 1) {

        rsvpMessage.textContent = "Please enter valid details.";

        return;
    }

    // REPLACE THIS WITH THE HOST'S WHATSAPP NUMBER
    // Include country code 91, without + or spaces.

    const whatsappNumber = "9959206066";

    const message =
        "Assalamu Alaikum! 🌸\n\n" +
        "I would love to attend the Haqeeqah Ceremony of Hamna Mariyam. 🎀\n\n" +
        "Guest Name: " + guestName + "\n" +
        "Number of Guests: " + guestCount + "\n\n" +
        "JazakAllah Khair! ❤️";

    const whatsappURL =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

    rsvpMessage.textContent =
        "Your WhatsApp message is ready! Please press Send. ❤️";

    rsvpForm.reset();

});