"use strict";

const APP_STORE_URL = "";
if (APP_STORE_URL) {
  for (const link of document.querySelectorAll("[data-appstore]")) {
    link.href = APP_STORE_URL;
    link.textContent = "App Store でダウンロード";
    link.removeAttribute("aria-disabled");
    link.removeAttribute("role");
  }
}
