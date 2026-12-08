const header = document.querySelector(".site-header");
const menuToggle = header.querySelector(".site-menu-toggle");
const navigation = header.querySelector(".site-nav");
const lessonItem = navigation.querySelector(".site-nav__lesson");
const lessonLink = lessonItem.querySelector("a");
const classToggle = lessonItem.querySelector(".site-nav__classes");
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
  classToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") === "false");
});

classToggle.addEventListener("click", () => {
  classToggle.setAttribute("aria-expanded", String(classToggle.getAttribute("aria-expanded") === "false"));
});

navigation.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || !mobileViewport.matches || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  setMenuOpen(false);
  const destination = new URL(link.href);
  if (destination.pathname !== location.pathname || !destination.hash) return;

  const section = document.getElementById(destination.hash.slice(1));
  if (!section) return;

  section.setAttribute("tabindex", "-1");
  requestAnimationFrame(() => section.focus({ preventScroll: true }));
});

lessonItem.addEventListener("pointerenter", () => {
  delete lessonItem.dataset.dismissed;
});

lessonItem.addEventListener("focusout", (event) => {
  if (!lessonItem.contains(event.relatedTarget) && !lessonItem.matches(":hover")) delete lessonItem.dataset.dismissed;
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
    return;
  }

  if (event.key === "Escape" && !mobileViewport.matches && lessonItem.matches(":hover, :focus-within")) {
    if (lessonItem.contains(document.activeElement)) lessonLink.focus();
    lessonItem.dataset.dismissed = "";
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

lessonLink.addEventListener("focus", (event) => {
  if (!lessonItem.contains(event.relatedTarget)) delete lessonItem.dataset.dismissed;
});

mobileViewport.addEventListener("change", () => {
  const focusWasInside = header.contains(document.activeElement) || menuToggle.getAttribute("aria-expanded") === "true";
  setMenuOpen(false);
  delete lessonItem.dataset.dismissed;
  if (!focusWasInside) return;

  if (mobileViewport.matches) menuToggle.focus();
  else navigation.querySelector('[aria-current="page"]').focus();
});
