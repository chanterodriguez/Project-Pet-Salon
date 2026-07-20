/* ══════════════════════════════════════════
   Pawlour — salon.js
   Salon object literal and display functions
══════════════════════════════════════════ */

// ── Salon Object Literal ─────────────────

const salon = {
  name: "Pawlour Boutique Pet Salon",
  hours: {
    open:  "9:00 AM",
    close: "6:00 PM"
  },
  phone: "(555) 018-2024",
  address: {
    street: "18 Rue de la Paix",
    city:   "New York",
    state:  "NY",
    zip:    "10001"
  }
};

// ── Top Bar — single line with separators ─

function displaySalonInfo() {
  const salonInfo = document.getElementById("salon-info");

  if (salonInfo) {
    salonInfo.innerHTML = "<p>" +
      salon.name +
      " <span class='dot'>·</span> " +
      "Hours: " + salon.hours.open + " – " + salon.hours.close +
      " <span class='dot'>·</span> " +
      salon.phone +
      " <span class='dot'>·</span> " +
      salon.address.street + ", " + salon.address.city + ", " +
      salon.address.state + " " + salon.address.zip +
    "</p>";
  }
}

// ── Footer Visit Us — multi-line ──────────

function displayFooterSalonInfo() {
  const footerInfo = document.getElementById("footer-salon-info");

  if (footerInfo) {
    footerInfo.innerHTML =
      "<p class='f-body' style='text-align:right;'>" +
        salon.address.street + "<br>" +
        salon.address.city + ", " + salon.address.state + " " + salon.address.zip +
        "<br><br>" +
        salon.phone +
        "<br>" +
        "Mon – Sat: " + salon.hours.open + " – " + salon.hours.close +
      "</p>";
  }
}

// ── Run both on page load ─────────────────

document.addEventListener("DOMContentLoaded", function () {
  displaySalonInfo();
  displayFooterSalonInfo();
});