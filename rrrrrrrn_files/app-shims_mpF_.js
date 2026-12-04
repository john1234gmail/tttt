// Lightweight shims for optional theme dependencies.
// Some pages include markup that triggers these libraries in `web/js/app.js`.
// If the libraries aren't bundled in this deployment, the theme script can crash
// and break UI interactions (sidebar, tabs, dropdowns).
(function () {
  'use strict';

  if (typeof window.Choices === 'undefined') {
    window.Choices = function () {
      // Minimal API used by app.js
      return {
        disable: function () {},
        enable: function () {},
        destroy: function () {},
      };
    };
  }

  if (typeof window.flatpickr === 'undefined') {
    window.flatpickr = function () {
      return {};
    };
  }

  if (typeof window.Toastify === 'undefined') {
    window.Toastify = function () {
      return { showToast: function () {} };
    };
  }
})();

