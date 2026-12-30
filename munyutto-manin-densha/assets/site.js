"use strict";

const APP_STORE_URL = "https://apps.apple.com/jp/app/id6848217420";
if (APP_STORE_URL) {
  for (const link of document.querySelectorAll("[data-appstore]")) {
    link.href = APP_STORE_URL;
    link.textContent = "App Store でダウンロード";
    link.removeAttribute("aria-disabled");
    link.removeAttribute("role");
  }
}
