const measurementId = "G-2KGJWYNGSS";

window.dataLayer = window.dataLayer || [];
// gtag.js は配列ではなく arguments オブジェクトが積まれることを前提にしているため、rest 引数にしない
window.gtag = function () {
  window.dataLayer.push(arguments);
};

window.gtag("js", new Date());
window.gtag("config", measurementId);

const tagScript = document.createElement("script");
tagScript.async = true;
tagScript.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
document.head.append(tagScript);
