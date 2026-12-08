const header = document.querySelector(".site-header");
const menuToggle = header.querySelector(".site-menu-toggle");
const navigation = header.querySelector(".site-nav");
const mobileViewport = window.matchMedia("(max-width: 760px)");
const background = document.querySelectorAll(".site-skip-link, main, .site-footer");

header.classList.add("site-header--interactive");

function setMenuOpen(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
  document.body.classList.toggle("site-menu-open", open);

  for (const element of background) element.inert = open;

  if (open) {
    header.setAttribute("role", "dialog");
    header.setAttribute("aria-modal", "true");
    header.setAttribute("aria-label", "メインメニュー");
    menuToggle.focus();
    return;
  }

  header.removeAttribute("role");
  header.removeAttribute("aria-modal");
  header.removeAttribute("aria-label");
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") === "false");
});

navigation.addEventListener("click", (event) => {
  if (!mobileViewport.matches || !event.target.closest("a") || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  setMenuOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
    return;
  }

  if (event.key !== "Tab" || menuToggle.getAttribute("aria-expanded") !== "true") return;

  const lastLink = navigation.querySelector(".site-nav__links > li:last-child > a");
  if (event.shiftKey && document.activeElement === menuToggle) {
    event.preventDefault();
    lastLink.focus();
  } else if (!event.shiftKey && document.activeElement === lastLink) {
    event.preventDefault();
    menuToggle.focus();
  }
});

mobileViewport.addEventListener("change", () => {
  const focusWasInside = header.contains(document.activeElement) || menuToggle.getAttribute("aria-expanded") === "true";
  setMenuOpen(false);
  if (!focusWasInside) return;

  if (mobileViewport.matches) menuToggle.focus();
  else navigation.querySelector('[aria-current="page"]').focus();
});
