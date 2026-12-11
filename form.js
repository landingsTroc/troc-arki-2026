const target = document.querySelector("#hubspot-form");
const status = document.querySelector("#form-status");
const preview = document.querySelector("#preview-form");
const { portalId, formId } = target.dataset;
const isPreview = location.hostname.endsWith(".chatgpt.site") || ["localhost", "127.0.0.1"].includes(location.hostname);

if (formId) {
  status.textContent = "Loading the booth sign-up form…";
  const errorMessage = "The booth sign-up form couldn’t load. Refresh the page to try again.";
  const timeout = setTimeout(() => { status.textContent = errorMessage; }, 10000);
  const embed = document.createElement("script");
  embed.src = "https://js.hsforms.net/forms/embed/v2.js";
  embed.addEventListener("error", () => {
    clearTimeout(timeout);
    status.textContent = errorMessage;
  });
  embed.addEventListener("load", () => {
    window.hbspt.forms.create({
      portalId, formId, region: "na1", target: "#hubspot-form",
      onFormReady() {
        clearTimeout(timeout);
        status.textContent = "";
      },
      onFormSubmitted() {
        status.textContent = "Thanks for connecting with T-ROC at ARKI. Our team will follow up after the show.";
        window.dataLayer?.push({ event: "arki_booth_signup_submitted" });
        const base = location.pathname.replace(/\/?(index\.html)?$/, "/");
        setTimeout(() => { location.href = base + "thanks/"; }, 300);
      }
    });
  });
  document.head.append(embed);
} else if (isPreview) {
  preview.hidden = false;
  status.textContent = "";
  preview.addEventListener("submit", (event) => {
    event.preventDefault();
    preview.reset();
    status.textContent = "Preview complete. No information was sent or saved.";
  });
}
