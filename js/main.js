"use strict";

/* ==========================================
   AUREUS FITNESS — MULTI-PAGE JAVASCRIPT
========================================== */

/* ==========================================
   HELPER FUNCTIONS
========================================== */

function getElement(id) {
  return document.getElementById(id);
}

function closeAllMenus() {
  const menuToggle = getElement("menu-toggle");
  const navMenu = getElement("nav-menu");

  if (menuToggle) {
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute(
      "aria-label",
      "Open navigation menu",
    );
  }

  if (navMenu) {
    navMenu.classList.remove("open");
  }
}

/* ==========================================
   HEADER SCROLL EFFECT
========================================== */

const header = getElement("header");

function updateHeader() {
  if (!header) {
    return;
  }

  header.classList.toggle("scrolled", window.scrollY > 40);
}

window.addEventListener("scroll", updateHeader);
updateHeader();

/* ==========================================
   MOBILE NAVIGATION
========================================== */

const menuToggle = getElement("menu-toggle");
const navMenu = getElement("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

function openMenu() {
  if (!menuToggle || !navMenu) {
    return;
  }

  menuToggle.classList.add("active");
  navMenu.classList.add("open");

  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute(
    "aria-label",
    "Close navigation menu",
  );
}

function closeMenu() {
  if (!menuToggle || !navMenu) {
    return;
  }

  menuToggle.classList.remove("active");
  navMenu.classList.remove("open");

  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute(
    "aria-label",
    "Open navigation menu",
  );
}

function toggleMenu() {
  if (!navMenu) {
    return;
  }

  const menuIsOpen = navMenu.classList.contains("open");

  if (menuIsOpen) {
    closeMenu();
  } else {
    openMenu();
  }
}

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", toggleMenu);
}

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 900) {
    closeMenu();
  }
});

/* ==========================================
   ACTIVE NAVIGATION LINK
   Works with separate HTML pages
========================================== */

function updateActivePageLink() {
  const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

  navLinks.forEach((link) => {
    const linkHref = link.getAttribute("href");

    if (!linkHref) {
      return;
    }

    const linkPage = linkHref.split("#")[0];

    link.classList.remove("active");

    if (
      linkPage === currentPage ||
      (currentPage === "" && linkPage === "index.html")
    ) {
      link.classList.add("active");
    }
  });
}

updateActivePageLink();

/* ==========================================
   MEMBERSHIP MODAL
========================================== */

const membershipModal = getElement("membership-modal");
const membershipButtons =
  document.querySelectorAll(".membership-button");
const closeMembershipButtons =
  document.querySelectorAll("[data-close-modal]");
const selectedMembership = getElement(
  "selected-membership",
);
const membershipForm = getElement("membership-form");
const membershipStatus = getElement(
  "membership-status",
);

let lastMembershipButton = null;

function openMembershipModal(
  membershipName,
  clickedButton,
) {
  if (!membershipModal) {
    return;
  }

  lastMembershipButton = clickedButton;

  if (selectedMembership) {
    selectedMembership.textContent =
      `You selected the ${membershipName} membership. Complete the form and our team will contact you.`;
  }

  membershipModal.classList.add("open");
  membershipModal.setAttribute("aria-hidden", "false");

  document.body.classList.add("modal-open");

  const firstInput =
    membershipModal.querySelector("input");

  if (firstInput) {
    window.setTimeout(() => {
      firstInput.focus();
    }, 200);
  }
}

function closeMembershipModal() {
  if (!membershipModal) {
    return;
  }

  membershipModal.classList.remove("open");
  membershipModal.setAttribute("aria-hidden", "true");

  document.body.classList.remove("modal-open");

  if (membershipStatus) {
    membershipStatus.textContent = "";
  }

  if (lastMembershipButton) {
    lastMembershipButton.focus();
  }
}

membershipButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const membershipName = button.dataset.membership
      ? button.dataset.membership
      : button.textContent.replace("Select", "").trim();

    openMembershipModal(membershipName, button);
  });
});

closeMembershipButtons.forEach((button) => {
  button.addEventListener(
    "click",
    closeMembershipModal,
  );
});

if (membershipForm) {
  membershipForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const memberNameInput = getElement("member-name");
    const memberName =
      memberNameInput?.value.trim() || "Member";

    if (membershipStatus) {
      membershipStatus.textContent =
        `Thank you, ${memberName}. Your membership request has been submitted.`;
    }

    membershipForm.reset();

    window.setTimeout(() => {
      closeMembershipModal();
    }, 2500);
  });
}

/* ==========================================
   CLASS SCHEDULE FILTERS
========================================== */

const scheduleFilters =
  document.querySelectorAll(".schedule-filter");
const classCards =
  document.querySelectorAll(".class-card");
const noClassesMessage = getElement(
  "no-classes-message",
);

scheduleFilters.forEach((filterButton) => {
  filterButton.addEventListener("click", () => {
    const selectedDay = filterButton.dataset.day;
    let visibleClasses = 0;

    scheduleFilters.forEach((button) => {
      button.classList.remove("active");
    });

    filterButton.classList.add("active");

    classCards.forEach((classCard) => {
      const classDay = classCard.dataset.day;

      const shouldShow =
        selectedDay === "all" ||
        selectedDay === classDay;

      classCard.classList.toggle(
        "hidden",
        !shouldShow,
      );

      if (shouldShow) {
        visibleClasses += 1;
      }
    });

    if (noClassesMessage) {
      noClassesMessage.classList.toggle(
        "visible",
        visibleClasses === 0,
      );
    }
  });
});

/* ==========================================
   CLASS BOOKING MODAL
========================================== */

const bookingModal = getElement("booking-modal");
const bookClassButtons =
  document.querySelectorAll(".book-class-button");
const closeBookingButtons =
  document.querySelectorAll("[data-close-booking]");

const bookingClassName = getElement(
  "booking-class-name",
);
const bookingClassDetails = getElement(
  "booking-class-details",
);

const bookingClassInput = getElement(
  "booking-class-input",
);
const bookingTimeInput = getElement(
  "booking-time-input",
);
const bookingCoachInput = getElement(
  "booking-coach-input",
);

const bookingForm = getElement("booking-form");
const bookingStatus = getElement("booking-status");

let lastBookingButton = null;

function openBookingModal(classCard, bookingButton) {
  if (!bookingModal || !classCard) {
    return;
  }

  const className =
    classCard.dataset.class || "Selected Class";
  const classTime =
    classCard.dataset.time || "Time unavailable";
  const coachName =
    classCard.dataset.coach || "Aureus Coach";

  lastBookingButton = bookingButton;

  if (bookingClassName) {
    bookingClassName.textContent = className;
  }

  if (bookingClassDetails) {
    bookingClassDetails.textContent =
      `${classTime} · With ${coachName}`;
  }

  if (bookingClassInput) {
    bookingClassInput.value = className;
  }

  if (bookingTimeInput) {
    bookingTimeInput.value = classTime;
  }

  if (bookingCoachInput) {
    bookingCoachInput.value = coachName;
  }

  bookingModal.classList.add("open");
  bookingModal.setAttribute("aria-hidden", "false");

  document.body.classList.add("modal-open");

  const bookingNameInput = getElement("booking-name");

  if (bookingNameInput) {
    window.setTimeout(() => {
      bookingNameInput.focus();
    }, 200);
  }
}

function closeBookingModal() {
  if (!bookingModal) {
    return;
  }

  bookingModal.classList.remove("open");
  bookingModal.setAttribute("aria-hidden", "true");

  document.body.classList.remove("modal-open");

  if (bookingStatus) {
    bookingStatus.textContent = "";
  }

  if (lastBookingButton) {
    lastBookingButton.focus();
  }
}

bookClassButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const classCard = button.closest(".class-card");

    openBookingModal(classCard, button);
  });
});

closeBookingButtons.forEach((button) => {
  button.addEventListener("click", closeBookingModal);
});

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const customerNameInput =
      getElement("booking-name");

    const customerName =
      customerNameInput?.value.trim() || "Member";

    const reservedClass =
      bookingClassInput?.value || "the selected class";

    if (bookingStatus) {
      bookingStatus.textContent =
        `Thank you, ${customerName}. Your spot in ${reservedClass} has been reserved.`;
    }

    bookingForm.reset();

    window.setTimeout(() => {
      closeBookingModal();
    }, 3000);
  });
}

/* ==========================================
   CONTACT FORM
========================================== */

const contactForm = getElement("contact-form");
const contactFormStatus = getElement("form-status");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const firstNameInput = getElement("first-name");
    const firstName =
      firstNameInput?.value.trim() || "there";

    if (contactFormStatus) {
      contactFormStatus.textContent =
        `Thank you, ${firstName}. Your request has been received.`;
    }

    contactForm.reset();

    window.setTimeout(() => {
      if (contactFormStatus) {
        contactFormStatus.textContent = "";
      }
    }, 6000);
  });
}

/* ==========================================
   ESCAPE KEY FOR ALL MODALS
========================================== */

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") {
    return;
  }

  if (membershipModal?.classList.contains("open")) {
    closeMembershipModal();
  }

  if (bookingModal?.classList.contains("open")) {
    closeBookingModal();
  }

  closeAllMenus();
});

/* ==========================================
   CLOSE MOBILE MENU WHEN CLICKING OUTSIDE
========================================== */

document.addEventListener("click", (event) => {
  if (!menuToggle || !navMenu) {
    return;
  }

  const clickedInsideMenu = navMenu.contains(
    event.target,
  );

  const clickedMenuButton = menuToggle.contains(
    event.target,
  );

  if (
    navMenu.classList.contains("open") &&
    !clickedInsideMenu &&
    !clickedMenuButton
  ) {
    closeMenu();
  }
});

/* ==========================================
   APPOINTMENT BOOKING PAGE
========================================== */

const appointmentForm = getElement("appointment-form");
const appointmentFirstName = getElement(
  "appointment-first-name",
);
const appointmentService = getElement(
  "appointment-service",
);
const appointmentTrainer = getElement(
  "appointment-trainer",
);
const appointmentDate = getElement(
  "appointment-date",
);
const appointmentTime = getElement(
  "appointment-time",
);
const appointmentStatus = getElement(
  "appointment-status",
);
const trainerSelectionMessage = getElement(
  "trainer-selection-message",
);

const appointmentServiceButtons =
  document.querySelectorAll(
    ".appointment-service-button",
  );

/* Prevent visitors from choosing a past date */

if (appointmentDate) {
  const today = new Date();
  const timezoneOffset = today.getTimezoneOffset() * 60000;

  const localDate = new Date(
    today.getTime() - timezoneOffset,
  )
    .toISOString()
    .split("T")[0];

  appointmentDate.min = localDate;
}

/* Read trainer name from the page URL */

function selectTrainerFromUrl() {
  if (!appointmentTrainer) {
    return;
  }

  const urlParameters = new URLSearchParams(
    window.location.search,
  );

  const selectedTrainer =
    urlParameters.get("trainer");

  if (!selectedTrainer) {
    return;
  }

  const trainerOptionExists = Array.from(
    appointmentTrainer.options,
  ).some((option) => {
    return option.value === selectedTrainer;
  });

  if (trainerOptionExists) {
    appointmentTrainer.value = selectedTrainer;

    if (trainerSelectionMessage) {
      trainerSelectionMessage.textContent =
        `${selectedTrainer} was selected from the Trainers page.`;
    }

    if (appointmentService) {
      appointmentService.value =
        "training-consultation";
    }
  }
}

selectTrainerFromUrl();

/* Service selection buttons */

appointmentServiceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (!appointmentService) {
      return;
    }

    const selectedService =
      button.dataset.service;

    appointmentService.value = selectedService;

    appointmentService.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

    window.setTimeout(() => {
      appointmentService.focus();
    }, 500);
  });
});

/* Clear trainer message when changed */

if (appointmentTrainer) {
  appointmentTrainer.addEventListener(
    "change",
    () => {
      if (!trainerSelectionMessage) {
        return;
      }

      if (appointmentTrainer.value) {
        trainerSelectionMessage.textContent =
          `${appointmentTrainer.value} is currently selected.`;
      } else {
        trainerSelectionMessage.textContent =
          "Our team will match you with an available trainer.";
      }
    },
  );
}

/* Appointment submission */

if (appointmentForm) {
  appointmentForm.addEventListener(
    "submit",
    (event) => {
      event.preventDefault();

      const firstName =
        appointmentFirstName?.value.trim() ||
        "there";

      const serviceOption =
        appointmentService?.options[
          appointmentService.selectedIndex
        ];

      const selectedService =
        serviceOption?.text ||
        "your selected appointment";

      const selectedDate =
        appointmentDate?.value ||
        "your preferred date";

      const selectedTime =
        appointmentTime?.value ||
        "your preferred time";

      if (appointmentStatus) {
        appointmentStatus.textContent =
          `Thank you, ${firstName}. Your request for ${selectedService} on ${selectedDate} at ${selectedTime} has been received. Our team will contact you to confirm availability.`;
      }

      appointmentForm.reset();

      if (trainerSelectionMessage) {
        trainerSelectionMessage.textContent = "";
      }

      window.setTimeout(() => {
        if (appointmentStatus) {
          appointmentStatus.textContent = "";
        }
      }, 10000);
    },
  );
}

/* ==========================================
   CURRENT FOOTER YEAR
========================================== */

const yearElements =
  document.querySelectorAll("#current-year");

yearElements.forEach((yearElement) => {
  yearElement.textContent =
    new Date().getFullYear();
});
