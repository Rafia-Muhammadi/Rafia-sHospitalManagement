
/* =====================================================
   APPOINTMENT DATE
===================================================== */

const dateInput = document.getElementById("appointmentDate");

if (dateInput) {

    const today = new Date().toISOString().split("T")[0];

    dateInput.min = today;
}


/* =====================================================
   TIME SLOT SELECTION
===================================================== */

const slots = document.querySelectorAll(".slot");

if (slots.length > 0) {

    slots.forEach(slot => {

        slot.addEventListener("click", function () {

            slots.forEach(s =>
                s.classList.remove("selected")
            );

            this.classList.add("selected");

            const selectedTime =
                document.getElementById("selectedTime");

            if (selectedTime) {
                selectedTime.value =
                    this.textContent.trim();
            }

        });

    });

}


/* =====================================================
   APPOINTMENT SUBMISSION
===================================================== */

const appointmentForm =
    document.getElementById("appointmentForm");

if (appointmentForm) {

    appointmentForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name =
            document.getElementById("patientName").value;

        const doctor =
            document.getElementById("doctor").value;

        const date =
            document.getElementById("appointmentDate").value;

        const time =
            document.getElementById("selectedTime").value;

        const department =
            document.getElementById("department").value;


        if (!time) {

            alert("Please select an appointment time.");

            return;
        }


        const confirmation =
            document.getElementById("confirmation");

        const confirmationText =
            document.getElementById("confirmationText");


        if (confirmation && confirmationText) {

            confirmation.style.display = "block";

            confirmationText.innerHTML =
                `Dear <b>${name}</b>, your appointment with
                <b>${doctor}</b> in
                <b>${department}</b> has been requested for
                <b>${date}</b> at <b>${time}</b>.`;

        }

    });

}


/* =====================================================
   HERO IMAGE SLIDER
===================================================== */

let slideIndex = 0;

const slides =
    document.querySelectorAll(".slide");

const dots =
    document.querySelectorAll(".dot");


function showSlide(index) {

    if (slides.length === 0) {
        return;
    }


    /* Remove active from all slides */

    slides.forEach(slide => {
        slide.classList.remove("active");
    });


    /* Remove active from all dots */

    dots.forEach(dot => {
        dot.classList.remove("active");
    });


    /* Loop forward */

    if (index >= slides.length) {
        slideIndex = 0;
    }


    /* Loop backward */

    if (index < 0) {
        slideIndex = slides.length - 1;
    }


    /* Activate current slide */

    slides[slideIndex].classList.add("active");


    /* Activate current dot */

    if (dots[slideIndex]) {
        dots[slideIndex].classList.add("active");
    }

}


/* =====================================================
   NEXT / PREVIOUS BUTTONS
===================================================== */

function changeSlide(direction) {

    slideIndex += direction;

    showSlide(slideIndex);

}


/* =====================================================
   DOT BUTTONS
===================================================== */

function currentSlide(index) {

    slideIndex = index - 1;

    showSlide(slideIndex);

}


/* =====================================================
   AUTOMATIC SLIDING
===================================================== */

if (slides.length > 1) {

    setInterval(function () {

        slideIndex++;

        showSlide(slideIndex);

    }, 4000);

}


/* Show first slide */

showSlide(slideIndex);

