const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const avatars = [
  "assets/avatars/a1.svg","assets/avatars/a2.svg",
  "assets/avatars/a3.svg","assets/avatars/a4.svg",
  "assets/avatars/a5.svg","assets/avatars/a6.svg"
];
const sampleImages = [
  "assets/media/m1.svg","assets/media/m2.svg",
  "assets/media/m3.svg","assets/media/m4.svg",
  "assets/media/m5.svg","assets/media/m6.svg",
  "assets/media/m7.svg","assets/media/m8.svg"
];

window.DI = {
  avatars, sampleImages,
  toast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  },
  esc(value) {
    return String(value).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" }[c]));
  }
};

