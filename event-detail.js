
// Fetch a single event from the OpenAgenda API


const API_KEY = "oa_pk_qGkYidllEpDBSRihCgEhxrhGZuNEyMCTcDxiHrPijeSWDXvksPnPRunnJJUBDCnq";
const AGENDA_UID = "90707514";

document.addEventListener("DOMContentLoaded", () => {
  const loadingState = document.getElementById("loading-state");
  const errorState = document.getElementById("error-state");
  const content = document.getElementById("event-detail-content");

  function showError() {
    if (loadingState) loadingState.hidden = true;
    if (errorState) errorState.hidden = false;
    if (content) content.hidden = true;
  }

  function renderEvent(apiEvent) {
    const titre = apiEvent.title?.fr || "Sans titre";
    document.title = `${titre} — VilleNova`;
    document.getElementById("event-title").textContent = titre;
    document.getElementById("event-category").textContent = "Événement";

    const img = document.getElementById("event-image");
    if (apiEvent.image && apiEvent.image.base && apiEvent.image.filename) {
      img.src = apiEvent.image.base + apiEvent.image.filename;
      img.alt = titre;
    } else {
      img.src = "assets/placeholder.webp";
      img.alt = "Image non disponible";
    }

    const description =
      apiEvent.longDescription?.fr ||
      apiEvent.description?.fr ||
      "Aucune description disponible.";
    document.getElementById("event-description").innerHTML = `<p>${description}</p>`;

    const videoContainer = document.getElementById("event-video-container");
    if (videoContainer) videoContainer.innerHTML = "";

    const lieu = apiEvent.location?.name || apiEvent.location?.city || "Lieu non précisé";
    document.getElementById("event-location").textContent = lieu;

    document.getElementById("event-datetime").textContent =
      apiEvent.dateRange?.fr || "Date à venir";

    const priceElement = document.getElementById("event-price");
    if (apiEvent["nm-gratuit"] === true) {
      priceElement.textContent = "Gratuit";
    } else if (apiEvent.conditions?.fr) {
      priceElement.textContent = apiEvent.conditions.fr;
    } else {
      priceElement.textContent = "Tarif non précisé";
    }

    if (loadingState) loadingState.hidden = true;
    if (content) content.hidden = false;
  }
  
  async function loadEventDetail() {
    const params = new URLSearchParams(window.location.search);
    const eventId = params.get("id");

    if (!eventId) {
      showError();
      return;
    }

    const url = `https://api.openagenda.com/v2/agendas/90707514/events?key=oa_pk_qGkYidllEpDBSRihCgEhxrhGZuNEyMCTcDxiHrPijeSWDXvksPnPRunnJJUBDCnq&size=6&detailed=1`
;

    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Erreur HTTP : ${response.status}`);
      }
      const data = await response.json();

      if (!data.events || data.events.length === 0) {
        throw new Error("Événement introuvable");
      }

      renderEvent(data.events[0]);
    } catch (error) {
      console.error("Erreur lors du chargement de l'événement :", error);
      showError();
    }
  }

  loadEventDetail();
});