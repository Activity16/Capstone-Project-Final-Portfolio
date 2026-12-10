document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // 1. DOM Manipulation: Project Category Filter
  // ==========================================
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const filterStatus = document.getElementById("filter-status");

  if (filterButtons.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        // Update active button styling & ARIA pressed state
        filterButtons.forEach((btn) => {
          btn.classList.remove("active");
          btn.setAttribute("aria-pressed", "false");
        });
        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        const selectedCategory = button.getAttribute("data-filter");
        let visibleCount = 0;

        projectCards.forEach((card) => {
          const cardCategory = card.getAttribute("data-category");
          if (selectedCategory === "all" || cardCategory === selectedCategory) {
            card.classList.remove("hidden");
            visibleCount++;
          } else {
            card.classList.add("hidden");
          }
        });

        if (filterStatus) {
          filterStatus.textContent = `Showing ${visibleCount} ${selectedCategory === "all" ? "" : selectedCategory} projects.`;
        }
      });
    });
  }

  // ==========================================
  // 2. Form Validation: Contact Form
  // ==========================================
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");
    const successBanner = document.getElementById("form-success");

    const setError = (input, errorId, message) => {
      const errorSpan = document.getElementById(errorId);
      input.setAttribute("aria-invalid", "true");
      errorSpan.textContent = message;
    };

    const clearError = (input, errorId) => {
      const errorSpan = document.getElementById(errorId);
      input.removeAttribute("aria-invalid");
      errorSpan.textContent = "";
    };

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      successBanner.textContent = "";
      let isValid = true;
      let firstInvalidField = null;

      // Validate Name
      if (nameInput.value.trim().length < 2) {
        setError(nameInput, "name-error", "Please enter your full name (at least 2 characters).");
        isValid = false;
        if (!firstInvalidField) firstInvalidField = nameInput;
      } else {
        clearError(nameInput, "name-error");
      }

      // Validate Email
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailInput.value.trim())) {
        setError(emailInput, "email-error", "Please enter a valid email address (e.g., name@example.com).");
        isValid = false;
        if (!firstInvalidField) firstInvalidField = emailInput;
      } else {
        clearError(emailInput, "email-error");
      }

      // Validate Message
      if (messageInput.value.trim().length < 15) {
        setError(messageInput, "message-error", "Please enter a message of at least 15 characters.");
        isValid = false;
        if (!firstInvalidField) firstInvalidField = messageInput;
      } else {
        clearError(messageInput, "message-error");
      }

      // Focus first invalid field for keyboard accessibility, or show success
      if (!isValid && firstInvalidField) {
        firstInvalidField.focus();
      } else {
        successBanner.textContent = "Thank you! Your message has been validated and sent.";
        contactForm.reset();
      }
    });
  }
});
