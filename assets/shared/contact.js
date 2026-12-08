const contactForm = document.querySelector("#contact-form");
const contactEmail = document.querySelector("#contact-email");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const fields = new FormData(contactForm);
  const subject = `【Crws】${fields.get("subject")}`;
  const body = [
    `お名前：${fields.get("name").trim()}`,
    `ご用件：${fields.get("subject")}`,
    `メールアドレス：${fields.get("email")}`,
    "",
    "備考：",
    fields.get("notes").trim(),
  ].join("\n").replace(/\n/g, "\r\n");

  location.href = `${contactEmail.href}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

contactForm.hidden = false;
