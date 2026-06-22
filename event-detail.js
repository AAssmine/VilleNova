// =============================================
// VILLENOVA — event-detail.js
// Squelette pour le Jour 3 (fiche détail événement)
// À compléter selon les consignes de l'étape 3
// =============================================

document.addEventListener("DOMContentLoaded", () => {
  const loadingState = document.getElementById("loading-state");
  const errorState = document.getElementById("error-state");
  const content = document.getElementById("event-detail-content");

  async function loadEventDetail() {
    const params = new URLSearchParams(window.location.search);
    const eventId = params.get("id");

    if (!eventId) {
      showError();
      return;
    }

    try {
      // TODO Étape 3 : remplacer par l'appel réel à l'API OpenAgenda
      // const response = await fetch(`URL_API_OPENAGENDA/${eventId}`);
      // if (!response.ok) throw new Error("Événement introuvable");
      // const event = await response.json();
      // renderEvent(event);

      loadingState.hidden = true;
      content.hidden = false;
    } catch (error) {
      console.error("Erreur lors du chargement de l'événement :", error);
      showError();
    }
  }

  function showError() {
    loadingState.hidden = true;
    errorState.hidden = false;
  }

  function renderEvent(event) {
    // TODO : remplir #event-title, #event-category, #event-description,
    // #event-location, #event-datetime, #event-price, #event-image, etc.
    // Mettre à jour document.title pour l'accessibilité.
  }

  loadEventDetail();
});
