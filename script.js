/* BON V1 interactions — keep content in this file easy to update. */
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

const year = document.querySelector("#current-year");
if (year) year.textContent = new Date().getFullYear();

/*
  Add confirmed events here when BON supplies their details.
  Do not publish sample or unverified event dates.
  Example:
  {
    title: "Event title",
    date: "Date confirmed by BON",
    location: "Venue or online",
    description: "Approved event description.",
    url: "https://confirmed-registration-or-information-link"
  }
*/
const bonEvents = [];

const eventList = document.querySelector("#event-list");
const eventDialog = document.querySelector("#event-dialog");

if (eventList && bonEvents.length) {
  bonEvents.forEach((event) => {
    const row = document.createElement("div");
    row.className = "event-item";

    const title = document.createElement("button");
    title.type = "button";
    title.textContent = event.title;

    const date = document.createElement("span");
    date.textContent = event.date || "Date to be announced";

    title.addEventListener("click", () => openEventDetails(event));
    row.append(title, date);
    eventList.append(row);
  });
}

function openEventDetails(event) {
  if (!eventDialog) return;
  document.querySelector("#event-dialog-title").textContent = event.title || "BON event";
  document.querySelector("#event-dialog-description").textContent = event.description || "";
  document.querySelector("#event-dialog-date").textContent = event.date || "To be announced";
  document.querySelector("#event-dialog-location").textContent = event.location || "To be announced";

  const link = document.querySelector("#event-dialog-link");
  if (event.url) {
    link.href = event.url;
    link.hidden = false;
  } else {
    link.hidden = true;
  }
  eventDialog.showModal();
}

if (eventDialog) {
  eventDialog.querySelector(".dialog-close").addEventListener("click", () => eventDialog.close());
  eventDialog.addEventListener("click", (event) => {
    if (event.target === eventDialog) eventDialog.close();
  });
}
