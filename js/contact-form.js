/**
 * NEXORA Digital Solutions — Contact Form Handler
 * Submits via Formspree (free static-hosting compatible service).
 * Replace YOUR_FORM_ID below after signing up at https://formspree.io
 */

(function () {
  "use strict";

  const FORMSPREE_URL = "https://formspree.io/f/YOUR_FORM_ID"; // ← Replace YOUR_FORM_ID

  const form      = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");
  const alertOk   = document.getElementById("alert-success");
  const alertErr  = document.getElementById("alert-error");

  if (!form) return;

  alertOk.style.display = "none";
  alertErr.style.display = "none";

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    submitBtn.disabled    = true;
    submitBtn.textContent = "Sending…";

    const formData = new FormData(form);

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        body: formData,
        headers: { "Accept": "application/json" }
      });

      if (response.ok) {
        showAlert(alertOk);
        form.reset();
      } else {
        showAlert(alertErr);
      }
    } catch (error) {
      console.error("Form submission error:", error);
      showAlert(alertErr);
    } finally {
      submitBtn.disabled    = false;
      submitBtn.textContent = "Send Message →";
    }
  });

  function showAlert(alertEl) {
    alertEl.style.display = "block";
    alertEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    setTimeout(() => { alertEl.style.display = "none"; }, 8000);
  }
})();
