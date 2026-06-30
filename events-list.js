// =============================================
// VILLENOVA — events-list.js
// Fetch events from the OpenAgenda API (async)
// =============================================

const API_KEY = "oa_pk_qGkYidllEpDBSRihCgEhxrhGZuNEyMCTcDxiHrPijeSWDXvksPnPRunnJJUBDCnq";
const AGENDA_UID = "90707514";
const API_URL = `https://api.openagenda.com/v2/agendas/90707514/events?key=oa_pk_qGkYidllEpDBSRihCgEhxrhGZuNEyMCTcDxiHrPijeSWDXvksPnPRunnJJUBDCnq&size=6&detailed=1`;

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("events-grid");
  const loadingState = document.getElementById("loading-state");
  const errorState = document.getElementById("error-state");
  const emptyState = document.getElementById("empty-state");
  const retryBtn = document.getElementById("retry-btn");

  // Transform an OpenAgenda event into our own simple format
  function normalizeEvent(apiEvent) {
    let image = "assets/placeholder.webp";
    let imageAlt = "Image de l'événement";
    if (apiEvent.image && apiEvent.image.base && apiEvent.image.filename) {
      image = apiEvent.image.base + apiEvent.image.filename;
      imageAlt = apiEvent.title?.fr || "Image de l'événement";
    }

    return {
      id: apiEvent.uid,
      titre: apiEvent.title?.fr || "Sans titre",
      dateText: apiEvent.dateRange?.fr || "Date à venir",
      lieu: apiEvent.location?.city || "Lieu non précisé",
      image: image,
      imageAlt: imageAlt
    };
  }

  // Create one event card (DOM element)
  function createEventCard(event) {
    const li = document.createElement("li");
    li.className = "event-card";

    const a = document.createElement("a");
    a.href = `event-detail.html?id=${event.id}`;
    a.className = "event-card__link";

    const mediaDiv = document.createElement("div");
    mediaDiv.className = "event-card__media";

    const img = document.createElement("img");
    img.src = event.image;
    img.alt = event.imageAlt;
    img.width = 800;
    img.height = 600;
    img.loading = "lazy";
    mediaDiv.appendChild(img);

    const dateSpan = document.createElement("span");
    dateSpan.className = "event-card__date";
    dateSpan.setAttribute("aria-hidden", "true");
    dateSpan.textContent = event.dateText;
    mediaDiv.appendChild(dateSpan);

    a.appendChild(mediaDiv);

    const bodyDiv = document.createElement("div");
    bodyDiv.className = "event-card__body";

    const title = document.createElement("h3");
    title.className = "event-card__title";
    title.textContent = event.titre;
    bodyDiv.appendChild(title);

    const location = document.createElement("p");
    location.className = "event-card__location";
    location.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <path d="M12 21s-7-6.5-7-11.5A7 7 0 0 1 19 9.5C19 14.5 12 21 12 21z" stroke="currentColor" stroke-width="2"/>
        <circle cx="12" cy="9.5" r="2.5" stroke="currentColor" stroke-width="2"/>
      </svg>
      ${event.lieu}
    `;
    bodyDiv.appendChild(location);

    a.appendChild(bodyDiv);
    li.appendChild(a);

    return li;
  }

  // Display events in the grid
  function renderEvents(events) {
    loadingState.hidden = true;
    errorState.hidden = true;
    emptyState.hidden = true;

    if (!events || events.length === 0) {
      emptyState.hidden = false;
      return;
    }

    grid.innerHTML = "";
    events.forEach(event => {
      grid.appendChild(createEventCard(event));
    });
  }

  // Fetch events from the API (asynchronous communication)
  async function loadEvents() {
    loadingState.hidden = false;
    errorState.hidden = true;
    emptyState.hidden = true;

    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`Erreur HTTP : ${response.status}`);
      }
      const data = await response.json();
      const events = data.events.map(normalizeEvent);
      renderEvents(events);
    } catch (error) {
      console.error("Erreur lors du chargement des événements :", error);
      loadingState.hidden = true;
      errorState.hidden = false;
    }
  }

  retryBtn?.addEventListener("click", loadEvents);

  loadEvents();
});