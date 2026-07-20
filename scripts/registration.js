/* ══════════════════════════════════════════
   Pawlour — registration.js
   Pet objects · petsList array ·
   displayPets · registerPet
══════════════════════════════════════════ */

// ── Pet Object Literals ──────────────────

const pet1 = {
  name:    "Mello",
  age:     15,
  gender:  "Male",
  breed:   "YorkiPoo",
  service: "Full Breed-Specific Groom"
};

const pet2 = {
  name:    "Mochi",
  age:     3,
  gender:  "Male",
  breed:   "Shih Tzu",
  service: "Luxury Bath & Blow Dry"
};

const pet3 = {
  name:    "Sake'",
  age:     5,
  gender:  "Male",
  breed:   "French Bulldog",
  service: "Spa Package"
};

// ── Pets Array ───────────────────────────
// Load each pet individually from localStorage.
// Falls back to default pets if nothing is saved.

function loadPets() {
  let count = parseInt(localStorage.getItem("pawlourPetsCount")) || 0;

  if (count > 0) {
    let loaded = [];
    for (let i = 0; i < count; i++) {
      let pet = localStorage.getItem("pawlourPet_" + i);
      if (pet) {
        loaded.push(JSON.parse(pet));
      }
    }
    return loaded;
  }
  return null;
}

let savedPets = loadPets();
const petsList = savedPets ? savedPets : [pet1, pet2, pet3];

// ── Save Helper ───────────────────────────
// Saves each pet on its own localStorage line

function savePets() {
  // Clear previous entries
  let prevCount = parseInt(localStorage.getItem("pawlourPetsCount")) || 0;
  for (let i = 0; i < prevCount; i++) {
    localStorage.removeItem("pawlourPet_" + i);
  }

  // Save each pet individually
  for (let i = 0; i < petsList.length; i++) {
    localStorage.setItem("pawlourPet_" + i, JSON.stringify(petsList[i]));
  }

  // Save the total count
  localStorage.setItem("pawlourPetsCount", petsList.length);
}

// ── Display Function ─────────────────────
// Renders petsList into the #body tbody

function displayPets() {
  const $body = $("#body");
  if (!$body.length) return;

  $body.empty();

  for (let i = 0; i < petsList.length; i++) {
    const $row = $("<tr>");

    $row.html(`
      <td>${petsList[i].name}</td>
      <td>${petsList[i].age}</td>
      <td>${petsList[i].breed}</td>
      <td>${petsList[i].gender}</td>
      <td>${petsList[i].service}</td>
      <td><button class="btn btn-danger" data-index="${i}">Delete</button></td>
    `);

    $body.append($row);
  }
}

// ── Register Pet Function ─────────────────
// Called by the Submit button onclick

// ── Register Pet Click Handler ────────────

$(document).ready(function () {

  // Render pets on page load
  displayPets();

  $("#registerBtn").click(function () {

    // 1. Get the values
    let petName    = $("#petName").val().trim();
    let petAge     = $("#petAge").val().trim();
    let petBreed   = $("#petBreed").val().trim();
    let petGender  = $("#petGender").val() || "";
    let petService = $("#petService").val() || "";

    // 2. Use the values
    if (petName == "" || petAge == "" || petBreed == "" || petGender == "" || petService == "") {
      $("#petName")   .css("border", "solid 2px red");
      $("#petAge")    .css("border", "solid 2px red");
      $("#petBreed")  .css("border", "solid 2px red");
      $("#petGender") .css("border", "solid 2px red");
      $("#petService").css("border", "solid 2px red");
    } else {
      // Clear all borders
      $("#petName")   .css("border", "");
      $("#petAge")    .css("border", "");
      $("#petBreed")  .css("border", "");
      $("#petGender") .css("border", "");
      $("#petService").css("border", "");

      // Build pet object
      var newPet = {
        name:    petName,
        age:     parseInt(petAge),
        gender:  petGender,
        breed:   petBreed,
        service: petService
      };

      // Add to array
      petsList.push(newPet);

      // Save each pet to its own localStorage entry
      savePets();

      // Update table
      displayPets();

      // Show success message
      $("#form-success").show();
      setTimeout(function () { $("#form-success").hide(); }, 4000);

      // Reset the form
      $("#pet-form")[0].reset();
    }

  });

  // Clear red borders as user fills each field
  $("#petName, #petAge, #petBreed").on("input", function () {
    $(this).css("border", "");
  });

  $("#petGender, #petService").on("change", function () {
    $(this).css("border", "");
  });

});