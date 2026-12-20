const tabButtons = document.querySelectorAll(".tab-btn");
const panels = document.querySelectorAll(".panel");
const nextButtons = document.querySelectorAll(".next-btn");

function showSection(targetId) {
  tabButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-target") === targetId);
  });

  panels.forEach((panel) => {
    panel.classList.toggle("active", panel.id === targetId);
  });
}

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showSection(button.getAttribute("data-target"));
  });
});

nextButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showSection(button.getAttribute("data-next"));
  });
});

const messageForm = document.getElementById("messageForm");

if (messageForm) {
  messageForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("custName").value.trim();
    const device = document.getElementById("custDevice").value.trim();
    const issue = document.getElementById("custIssue").value.trim();

    const text = `Hi SmartStart Tech, my name is ${name}. Device: ${device}. Issue: ${issue}`;
    const whatsappURL = `https://wa.me/27790852640?text=${encodeURIComponent(text)}`;

    window.open(whatsappURL, "_blank");
  });
}
