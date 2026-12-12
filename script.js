/*
  KK DIGITAL XEROX & INTERNET — CONTACT SETTINGS
  Replace the sample values below with your real shop details.
  WhatsApp number must include country code, digits only (India: 91 + 10-digit number).
*/
const SHOP = {
  phoneDisplay: "+91 93813 45408",
  phoneLink: "+919381345408",
  whatsapp: "919381345408",
  email: "KKDIGITAL541@GMAIL.COM",
  address: "Opposite Palamur University, Mahabubnagar, Telangana, India",
  hours: "Daily: 9:00 AM – 10:00 PM",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Opposite+Palamur+University%2C+Mahabubnagar%2C+Telangana%2C+India"
};

document.querySelectorAll("[data-phone]").forEach(el => {
  el.textContent = SHOP.phoneDisplay;
  el.href = `tel:${SHOP.phoneLink}`;
});
document.querySelectorAll("[data-email]").forEach(el => {
  el.textContent = SHOP.email;
  el.href = `mailto:${SHOP.email}`;
});
document.querySelectorAll("[data-address]").forEach(el => el.textContent = SHOP.address);
document.querySelectorAll("[data-hours]").forEach(el => el.textContent = SHOP.hours);
document.querySelectorAll("[data-map]").forEach(el => el.href = SHOP.mapUrl);

const whatsappUrl = `https://wa.me/${SHOP.whatsapp}`;
document.querySelectorAll("[data-whatsapp]").forEach(el => {
  el.href = whatsappUrl;
  el.target = "_blank";
  el.rel = "noopener";
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("enquiryForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = form.get("name").trim();
  const phone = form.get("phone").trim();
  const service = form.get("service");
  const message = form.get("message").trim();
  const text = `Hello KK Digital Xerox & Internet,%0A%0AName: ${encodeURIComponent(name)}%0AMobile: ${encodeURIComponent(phone)}%0AService: ${encodeURIComponent(service)}%0AMessage: ${encodeURIComponent(message || "Please contact me.")}`;
  window.open(`https://wa.me/${SHOP.whatsapp}?text=${text}`, "_blank", "noopener");
});
