// Initialize AOS Animations
AOS.init({
  duration: 1000,
  easing: "ease-out-back",
  once: true,
  mirror: false,
  offset: 120,
  delay: 100,
});

window.addEventListener("load", () => {
  // document.body.style.opacity = '1';

  AOS.refresh();
});

const dateInput = document.getElementById("resDate");
const today = new Date().toISOString().split("T")[0];
if (dateInput) {
  dateInput.setAttribute("min", today);
}

const form = document.getElementById("resForm");

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  // --- INPUT VALUES ---
  const name = document.getElementById("resName").value;
  const email = document.getElementById("resEmail").value;
  const selectedDate = document.getElementById("resDate").value;
  const persons = document.getElementById("resPersons").value;

  // --- INDIA TIME CALCULATION ---
  const now = new Date();
  const indiaTime = now.toLocaleString("en-GB", { timeZone: "Asia/Kolkata" });

  const istInput = document.getElementById("istTime");
  if (istInput) istInput.value = indiaTime;

  // --- VALIDATIONS ---

  const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
  if (!emailPattern.test(email)) {
    Swal.fire({
      icon: "error",
      title: "Invalid Email",
      text: "Please enter a valid email address",
    });
    return;
  }

  // B. Date check
  if (selectedDate < today) {
    Swal.fire({
      icon: "error",
      title: "Wrong Date",
      text: "Booking cannot be done on old dates!",
    });
    return;
  }

  // C. Persons select check
  if (persons === "") {
    Swal.fire({
      icon: "error",
      title: "Missing Info",
      text: "Please select the number of persons!",
    });
    return;
  }

  // --- DATA SENDING ---

  Swal.fire({
    title: "Sending Request...",
    text: "Checking availability...",
    allowOutsideClick: false,
    didOpen: () => {
      Swal.showLoading();
    },
  });

  const formData = new FormData(this);
  try {
    const response = await fetch(this.action, {
      method: this.method,
      body: formData,
      headers: { Accept: "application/json" },
    });

    if (response.ok) {
      Swal.fire({
        icon: "success",
        title: "Reservation Confirmed!",
        text: `Hi ${name}, Your booking has been confirmed for ${selectedDate}.`,
        confirmButtonColor: "#ffc107",
      });
      this.reset();
    } else {
      throw new Error("Network error");
    }
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Something went wrong! Please try again later.",
    });
  }
});
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});
new Typed("#typed-text", {
  strings: [
    "Authentic Flavors",
    "Luxury Dining",
    "Memorable Evenings",
    "Taste Beyond Imagination",
  ],
  typeSpeed: 60,
  backSpeed: 40,
  backDelay: 1500,
  loop: true,
});
window.addEventListener("scroll", () => {
  const scrollTop = document.documentElement.scrollTop;
  const scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const scrollPercent = (scrollTop / scrollHeight) * 100;

  document.getElementById("progress-bar").style.width = scrollPercent + "%";
});

window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").style.display = "none";
  }, 1500);
});
// MENU FILTERING

const filterButtons = document.querySelectorAll(".filter-btn");

const menuCards = document.querySelectorAll(".menu-card-custom");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // active button
    filterButtons.forEach((btn) => btn.classList.remove("active"));

    button.classList.add("active");

    const filter = button.getAttribute("data-filter");

    menuCards.forEach((card) => {
      if (filter === "all" || card.classList.contains(filter)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});
// MENU SEARCH

const searchInput = document.getElementById("menu-search");

if (searchInput) {
  searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();

    menuCards.forEach((card) => {
      const text = card.textContent.toLowerCase();

      if (text.includes(value)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
}
