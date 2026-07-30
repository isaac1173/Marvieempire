// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

// Create overlay for mobile menu
const overlay = document.createElement("div");
overlay.className = "nav-overlay";
document.body.appendChild(overlay);

function closeMenu() {
  navToggle.classList.remove("active");
  mainNav.classList.remove("open");
  overlay.classList.remove("show");
  document.body.style.overflow = "";
}

function openMenu() {
  navToggle.classList.add("active");
  mainNav.classList.add("open");
  overlay.classList.add("show");
  document.body.style.overflow = "hidden";
}

navToggle.addEventListener("click", () => {
  if (mainNav.classList.contains("open")) {
    closeMenu();
  } else {
    openMenu();
  }
});

overlay.addEventListener("click", closeMenu);

// Close menu when a nav link is clicked
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// Live search filter + feedback message
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("search");
  const products = document.querySelectorAll(".product");
  const searchSection = document.querySelector(".search-section");

  // Feedback message under the search box
  const feedbackMsg = document.createElement("p");
  feedbackMsg.style.marginTop = "10px";
  feedbackMsg.style.fontWeight = "bold";
  feedbackMsg.style.color = "#555";
  searchSection.appendChild(feedbackMsg);

  searchInput.addEventListener("input", (e) => {
    const searchTerm = e.target.value.trim();
    const lowerSearchTerm = searchTerm.toLowerCase();
    let visibleCount = 0;

    if (searchTerm === "") {
      feedbackMsg.textContent = "";
    } else {
      feedbackMsg.textContent = `Searching for: "${searchTerm}"`;
    }

    products.forEach((product) => {
      const productName = product.querySelector("h3").textContent.toLowerCase();
      if (productName.includes(lowerSearchTerm)) {
        product.style.display = "";
        visibleCount++;
      } else {
        product.style.display = "none";
      }
    });

    // Show message when nothing matches
    if (visibleCount === 0 && searchTerm !== "") {
      feedbackMsg.textContent = `No perfumes found for "${searchTerm}"`;
      feedbackMsg.style.color = "#c0392b";
    } else if (searchTerm !== "") {
      feedbackMsg.style.color = "#555";
    }
  });
});
