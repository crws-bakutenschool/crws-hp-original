const contactForm = document.querySelector("#contact-form");
const contactEmail = "crws.bakuten@gmail.com";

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

  // 氏名・メールアドレス・備考は送らず、選択式のご用件だけを記録する
  window.gtag("event", "contact_mail_open", { inquiry_type: fields.get("subject") });

  location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

contactForm.hidden = false;
