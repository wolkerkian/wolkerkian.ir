/* =========================================
   EMAILJS CONFIGURATION
========================================= */

const EMAILJS_PUBLIC_KEY = "xK8p_kxids2kmfJ5w";
const EMAILJS_SERVICE_ID = "service_u96retb";
const EMAILJS_TEMPLATE_ID = "template_z32ja2c";


/* =========================================
   INITIALIZE EMAILJS
========================================= */

const emailService = window.emailjs;
emailService?.init({
  publicKey: EMAILJS_PUBLIC_KEY
});


/* =========================================
   SCENES
========================================= */

const scenes = document.querySelectorAll(".scene");
const prism = document.getElementById("prism");

let currentScene = 0;

function showScene(index) {

  if (index < 0 || index >= scenes.length) {
    return;
  }

  currentScene = index;

  scenes.forEach((scene, i) => {
    scene.classList.toggle("active", i === index);
  });
  const scene = scenes[index];
  scene.scrollTop = 0;
  const heading = scene.querySelector("h1, h2");
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
}


/* =========================================
   PRISM TRANSITION
========================================= */

function transitionTo(index) {

  if (index < 0 || index >= scenes.length || prism.classList.contains("active")) {
    return;
  }

  prism.classList.add("active");

  /*
    Change scene while the prism is covering
    the screen.
  */
  setTimeout(() => {
    showScene(index);
  }, 420);

  /*
    Remove the prism after animation.
  */
  setTimeout(() => {
    prism.classList.remove("active");
  }, 1050);
}


/* =========================================
   NEXT BUTTONS
========================================= */

document.querySelectorAll("[data-next]").forEach(button => {

  button.addEventListener("click", () => {

    transitionTo(currentScene + 1);

  });

});


/* =========================================
   TIME SELECTION
========================================= */

let selectedTime = null;

const timeButtons = document.querySelectorAll(".time-option");
const errorMessage = document.getElementById("time-error");

timeButtons.forEach(button => {
  button.setAttribute("aria-pressed", "false");

  button.addEventListener("click", () => {

    timeButtons.forEach(btn => {
      const selected = btn === button;
      btn.classList.toggle("selected", selected);
      btn.setAttribute("aria-pressed", String(selected));
    });

    selectedTime = button.dataset.time;
    errorMessage.classList.remove("show");

  });

});


/* =========================================
   SUBMIT
========================================= */

const submitButton = document.getElementById("submit-plan");

submitButton.addEventListener("click", async () => {

  const opinion =
    document
      .getElementById("opinion")
      .value
      .trim();

  /*
    Require a time.
  */

  if (!selectedTime) {

    errorMessage.textContent = "Choose a time first.";
    errorMessage.classList.add("show");

    return;
  }

  if (!emailService) {
    errorMessage.textContent = "The email service could not load. Reload the page and try again.";
    errorMessage.classList.add("show");
    return;
  }

  /*
    Disable button while sending.
  */

  submitButton.disabled = true;
  timeButtons.forEach(button => { button.disabled = true; });
  errorMessage.classList.remove("show");

  submitButton.textContent = "SENDING...";


  /*
    Data sent to EmailJS.
  */

  const templateParams = {

    time: selectedTime,

    opinion: opinion || "No additional opinion.",

    submitted_at: new Date().toLocaleString(),

    page: window.location.href

  };


  try {

    await emailService.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams
    );


    /*
      Put selected time on final screen.
    */

    document.getElementById(
      "final-time"
    ).textContent = templateParams.time;


    /*
      Move to final screen.
    */

    transitionTo(5);


  } catch (error) {

    console.error(
      "EmailJS error:",
      error
    );

    submitButton.disabled = false;
    timeButtons.forEach(button => { button.disabled = false; });

    submitButton.textContent =
      "ARE YOU IN, DEAR STAR? →";

    errorMessage.textContent = "Something went wrong sending the plan. Please try again.";
    errorMessage.classList.add("show");

  }

});
