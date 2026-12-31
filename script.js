"use strict";

const opening = document.getElementById("opening");
const envelope = document.getElementById("envelope");
const openButton = document.getElementById("openInvitation");
const main = document.getElementById("main");

document.body.classList.add("opening-active");

const revealTargets = document.querySelectorAll(
  ".hero-content, .section-heading, .event-card, .countdown, .venue-card, .invitation-inner, .rsvp-form, .finale > *"
);

revealTargets.forEach((element) => element.classList.add("reveal-ready"));

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}

openButton.addEventListener("click", () => {
  if (envelope.classList.contains("opening-animation")) return;

  envelope.classList.add("opening-animation");
  openButton.disabled = true;

  window.setTimeout(() => {
    opening.classList.add("opened");
    main.hidden = false;
    document.body.classList.remove("opening-active");
    window.setTimeout(() => opening.remove(), 1100);
  }, 1700);
});

function updateCountdown() {
  const target = new Date("2027-02-10T00:00:00+05:30").getTime();
  const now = Date.now();
  const remaining = Math.max(0, target - now);

  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");

  if (remaining === 0) {
    document.getElementById("countdown-heading").textContent = "Today Is Our Wedding Day";
  }
}

updateCountdown();
window.setInterval(updateCountdown, 1000);

const rsvpForm = document.getElementById("rsvpForm");
if (rsvpForm) {
  const guestName = document.getElementById("guestName");
  const nameError = document.getElementById("nameError");
  const formStatus = document.getElementById("formStatus");

  guestName.addEventListener("input", () => {
    if (guestName.value.trim()) {
      guestName.removeAttribute("aria-invalid");
      nameError.textContent = "";
    }
  });

  rsvpForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = guestName.value.trim();
    if (!name) {
      guestName.setAttribute("aria-invalid", "true");
      nameError.textContent = "Please enter your name.";
      guestName.focus();
      return;
    }

    guestName.removeAttribute("aria-invalid");
    nameError.textContent = "";
    const data = new FormData(rsvpForm);
    const attendance = data.get("attendance");
    const message = document.getElementById("message").value.trim();
    const lines = ["Wedding RSVP - Kajal & Rajesh", `Name: ${name}`];
    if (attendance) lines.push(`Attendance: ${attendance}`);
    if (message) lines.push(`Message: ${message}`);

    formStatus.textContent = "Opening WhatsApp. Please press Send to complete your RSVP.";
    window.location.href = `https://wa.me/918340601615?text=${encodeURIComponent(lines.join("\n"))}`;
  });
}
