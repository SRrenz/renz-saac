"use strict";

// 1. SELECT HTML ELEMENTS
// querySelector() finds the first HTML element that matches the CSS selector.
// We use these elements to control the theme toggle button and its label.

const themeButton = document.querySelector(".theme-toggle");
const themeLabel = document.querySelector(".theme-label");

// 2. CREATE A FUNCTION TO SET THE THEME
// This function accepts a boolean value:
// true  = Dark theme
// false = Light theme

function setTheme(isDark) {
  // classList.toggle() adds or removes the "dark-theme" class.
  // If isDark is true, the class is added.
  // If isDark is false, the class is removed.
  // The second argument forces the desired state.

  document.body.classList.toggle("dark-theme", isDark);

  // 3. UPDATE THE BUTTON ACCESSIBILITY LABEL
  // Check if the theme button exists before modifying it.
  // This prevents errors if the button is missing from the HTML.

  if (themeButton) {
    // aria-label provides an accessible description for screen readers.
    // It tells users what action the button will perform next.

    themeButton.setAttribute(
      "aria-label",
      isDark ? "Switch to light theme" : "Switch to dark theme",
    );

    // 4. UPDATE THE VISIBLE BUTTON TEXT
    // Check if the theme label exists before changing its text.
    // The ternary operator chooses the appropriate text based on the theme.

    if (themeLabel) {
      themeLabel.textContent = isDark ? "Light mode" : "Dark mode";
    }
  }
}

// 5. LOAD THE SAVED THEME WHEN THE PAGE OPENS
// localStorage.getItem() retrieves the previously saved theme.
// If the saved value is "dark", the condition becomes true.
// Otherwise, the page uses the light theme by default.

setTheme(localStorage.getItem("portfolio-theme") === "dark");

// 6. ADD A CLICK EVENT TO THE THEME BUTTON
// First, check if the button exists.
// addEventListener() listens for a click from the user.

if (themeButton) {
  themeButton.addEventListener("click", () => {
    // Check whether the body currently has the "dark-theme" class.
    // The ! (NOT) operator reverses the current state.
    // This allows us to switch between dark and light themes.

    const isDark = !document.body.classList.contains("dark-theme");

    // Apply the newly selected theme and update the button label.

    setTheme(isDark);

    // Save the user's theme preference in localStorage.
    // This allows the selected theme to persist even after refreshing
    // or reopening the browser.

    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
  });
}
