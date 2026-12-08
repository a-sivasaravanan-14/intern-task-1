/**
 * Semantic Portfolio — Accessible Interactions & Form Validation
 * Pure Vanilla JavaScript (ES6+), zero external dependencies.
 */

(function () {
  "use strict";

  /**
   * Initialize accessible mobile navigation menu toggle.
   */
  function initNavigation() {
    const toggleBtn = document.querySelector(".nav-toggle");
    const nav = document.getElementById("primary-navigation");

    if (!toggleBtn || !nav) {
      return;
    }

    const setMenuState = (isOpen) => {
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      toggleBtn.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
      nav.classList.toggle("is-open", isOpen);
    };

    toggleBtn.addEventListener("click", () => {
      const currentlyOpen = toggleBtn.getAttribute("aria-expanded") === "true";
      setMenuState(!currentlyOpen);
    });

    // Allow Escape key to close the mobile menu and restore focus to the toggle
    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        toggleBtn.getAttribute("aria-expanded") === "true"
      ) {
        setMenuState(false);
        toggleBtn.focus();
      }
    });

    // Reset mobile menu state when transitioning to desktop viewport
    const desktopMedia = window.matchMedia("(min-width: 48rem)");
    const handleViewportChange = (event) => {
      if (event.matches) {
        setMenuState(false);
      }
    };

    if (typeof desktopMedia.addEventListener === "function") {
      desktopMedia.addEventListener("change", handleViewportChange);
    }
  }

  /**
   * Initialize accessible project category filters on projects.html.
   */
  function initProjectFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
    const projectArticles = document.querySelectorAll(".project-entry[data-categories]");
    const filterStatus = document.getElementById("filter-status");

    if (filterButtons.length === 0 || projectArticles.length === 0) {
      return;
    }

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const selected = button.dataset.filter;

        filterButtons.forEach((btn) => {
          btn.setAttribute("aria-pressed", String(btn === button));
        });

        let visibleCount = 0;
        projectArticles.forEach((article) => {
          const categories = (article.dataset.categories || "").split(/\s+/);
          const matches = selected === "all" || categories.includes(selected);
          article.hidden = !matches;
          if (matches) {
            visibleCount += 1;
          }
        });

        if (filterStatus) {
          const label = button.textContent.trim();
          filterStatus.textContent = `Showing ${visibleCount} project${
            visibleCount === 1 ? "" : "s"
          } for ${label}.`;
        }
      });
    });
  }

  /**
   * Pre-populate contact subject when navigated via ?subject=... query parameter.
   */
  function initSubjectPrefill() {
    const subjectInput = document.getElementById("contact-subject");
    if (!subjectInput) {
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const subjectParam = params.get("subject");
    if (subjectParam && subjectParam.trim().length > 0) {
      subjectInput.value = subjectParam.trim();
    }
  }

  /**
   * Initialize accessible client-side contact form validation on contact.html.
   */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) {
      return;
    }

    const errorSummary = document.getElementById("form-error-summary");
    const errorList = document.getElementById("form-error-list");
    const statusBox = document.getElementById("form-status");

    const fields = [
      {
        input: document.getElementById("contact-name"),
        errorEl: document.getElementById("name-error"),
        label: "Full Name",
        validate: (value) => {
          if (!value) {
            return "Please enter your full name.";
          }
          if (value.length < 2) {
            return "Full name must be at least 2 characters.";
          }
          return "";
        },
      },
      {
        input: document.getElementById("contact-email"),
        errorEl: document.getElementById("email-error"),
        label: "Email Address",
        validate: (value) => {
          if (!value) {
            return "Please enter your email address.";
          }
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
          if (!emailPattern.test(value)) {
            return "Please enter a valid email address (for example, name@example.com).";
          }
          return "";
        },
      },
      {
        input: document.getElementById("contact-subject"),
        errorEl: document.getElementById("subject-error"),
        label: "Subject",
        validate: (value) => {
          if (!value) {
            return "Please enter a subject for your message.";
          }
          if (value.length < 3) {
            return "Subject must be at least 3 characters.";
          }
          return "";
        },
      },
      {
        input: document.getElementById("contact-message"),
        errorEl: document.getElementById("message-error"),
        label: "Message",
        validate: (value) => {
          if (!value) {
            return "Please enter a message.";
          }
          if (value.length < 10) {
            return "Message must be at least 10 characters so your inquiry has enough detail.";
          }
          return "";
        },
      },
    ];

    let hasAttemptedSubmit = false;

    const setFieldError = (field, message) => {
      if (!field.input || !field.errorEl) {
        return;
      }

      if (message) {
        field.input.setAttribute("aria-invalid", "true");
        field.errorEl.textContent = message;
        field.errorEl.hidden = false;
      } else {
        field.input.removeAttribute("aria-invalid");
        field.errorEl.textContent = "";
        field.errorEl.hidden = true;
      }
    };

    const validateField = (field) => {
      const value = field.input ? field.input.value.trim() : "";
      const message = field.validate(value);
      setFieldError(field, message);
      return message;
    };

    // Re-validate individual fields after blur or live input once touched/submitted
    fields.forEach((field) => {
      if (!field.input) {
        return;
      }

      field.input.addEventListener("blur", () => {
        if (hasAttemptedSubmit || field.input.value.trim().length > 0) {
          validateField(field);
        }
      });

      field.input.addEventListener("input", () => {
        if (hasAttemptedSubmit || field.input.getAttribute("aria-invalid") === "true") {
          validateField(field);
        }
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      hasAttemptedSubmit = true;

      if (statusBox) {
        statusBox.hidden = true;
        statusBox.textContent = "";
      }

      const errors = [];
      fields.forEach((field) => {
        const errorMessage = validateField(field);
        if (errorMessage && field.input) {
          errors.push({
            id: field.input.id,
            label: field.label,
            message: errorMessage,
          });
        }
      });

      if (errors.length > 0) {
        if (errorSummary && errorList) {
          errorList.textContent = "";
          errors.forEach((err) => {
            const listItem = document.createElement("li");
            const link = document.createElement("a");
            link.href = `#${err.id}`;
            link.textContent = `${err.label}: ${err.message}`;
            link.addEventListener("click", (linkEvent) => {
              linkEvent.preventDefault();
              const target = document.getElementById(err.id);
              if (target) {
                target.focus();
              }
            });
            listItem.appendChild(link);
            errorList.appendChild(listItem);
          });

          errorSummary.hidden = false;
          errorSummary.focus();
        }
        return;
      }

      // All fields valid — hide error summary and announce frontend-only confirmation
      if (errorSummary && errorList) {
        errorSummary.hidden = true;
        errorList.textContent = "";
      }

      const senderName = fields[0].input.value.trim();
      const senderSubject = fields[2].input.value.trim();

      // Reset inputs first (which triggers the reset listener) before showing confirmation
      form.reset();
      hasAttemptedSubmit = false;

      if (statusBox) {
        statusBox.textContent = "";

        const heading = document.createElement("p");
        const strong = document.createElement("strong");
        strong.textContent = `Validation passed, ${senderName}.`;
        heading.appendChild(strong);

        const detail = document.createElement("p");
        detail.textContent =
          `Your message ("${senderSubject}") passed all accessibility and input checks. ` +
          "Because this is a static frontend portfolio with no backend email server, no email was transmitted.";
        detail.style.marginBottom = "0";

        statusBox.appendChild(heading);
        statusBox.appendChild(detail);
        statusBox.hidden = false;
        statusBox.focus();
      }
    });

    form.addEventListener("reset", () => {
      hasAttemptedSubmit = false;
      fields.forEach((field) => setFieldError(field, ""));
      if (errorSummary && errorList) {
        errorSummary.hidden = true;
        errorList.textContent = "";
      }
      if (statusBox) {
        statusBox.hidden = true;
        statusBox.textContent = "";
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initProjectFilters();
    initSubjectPrefill();
    initContactForm();
  });
})();
