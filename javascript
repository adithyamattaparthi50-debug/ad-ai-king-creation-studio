

document.addEventListener("DOMContentLoaded", function () {

  // Contact details
  const WHATSAPP_NUMBER = "917842648008";
  const INSTAGRAM_URL =
    "https://www.instagram.com/_call_me_king_adithya_01/";

  const form = document.getElementById("orderForm");
  const successScreen = document.getElementById("successScreen");
  const whatsappLink = document.getElementById("whatsappOrderLink");

  // Customer form submission
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      // Read customer details
      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const service = document.getElementById("service").value;
      const budget = document.getElementById("budget").value;
      const requirements =
        document.getElementById("requirements").value.trim();

      // Validate customer name and form
      if (!name || !form.checkValidity()) {
        form.reportValidity();
        return;
      }

      // Create WhatsApp order message
      const message =
        "Hello AI Creative Studio!\n\n" +
        "New Customer Order\n\n" +
        "Customer Name: " + name + "\n" +
        "Phone Number: " + phone + "\n" +
        "Service: " + service + "\n" +
        "Budget: " + budget + "\n" +
        "Requirements: " + requirements;

      // Prepare WhatsApp URL
      const whatsappURL =
        "https://wa.me/" + WHATSAPP_NUMBER +
        "?text=" + encodeURIComponent(message);

      // Add WhatsApp URL to success screen button
      if (whatsappLink) {
        whatsappLink.href = whatsappURL;
      }

      // Hide website and show success screen
      document.querySelector("header").style.display = "none";
      document.querySelector("main").style.display = "none";
      document.querySelector("footer").style.display = "none";

      if (successScreen) {
        successScreen.style.display = "block";
      }

      window.scrollTo(0, 0);
    });
  }

  // Instagram button
  const instagramButton =
    document.getElementById("instagramBtn");

  if (instagramButton) {
    instagramButton.addEventListener("click", function () {
      window.open(INSTAGRAM_URL, "_blank", "noopener");
    });
  }

  // Back to Home
  window.goHome = function () {
    if (successScreen) {
      successScreen.style.display = "none";
    }

    document.querySelector("header").style.display = "";
    document.querySelector("main").style.display = "";
    document.querySelector("footer").style.display = "";

    window.scrollTo(0, 0);
  };

  // Footer year (optional)
  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
  
// Return to Screen 1
function goHome() {
  screen2.style.display = "none";
  screen1.style.display = "block";

  document.querySelector("header").style.display = "";
  document.querySelector("footer").style.display = "";

  window.scrollTo(0, 0);
}

// Open Instagram
document.getElementById("instagramBtn").onclick = function() {
  window.open(
    "https://www.instagram.com/_call_me_king_adithya_01/",
    "_blank"
  );
};

});
