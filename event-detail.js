
// Display the detail page of an event


document.addEventListener("DOMContentLoaded", () => {
  const loadingState = document.getElementById("loading-state");
  const errorState = document.getElementById("error-state");
  const content = document.getElementById("event-detail-content");

  // Show error state and hide all other states
  function showError() {
    loadingState.hidden = true;
    errorState.hidden = false;
    content.hidden = true;
  }

  // Render the event data into the DOM
  function renderEvent(event) {
    // Update page title for accessibility
    document.title = `${event.titre} — VilleNova`;

    // Update event image
    const img = document.getElementById("event-image");
    img.src = event.image;
    img.alt = event.imageAlt;

    // Update category and title
    document.getElementById("event-category").textContent = event.categorie;
    document.getElementById("event-title").textContent = event.titre;

    // Update description
    document.getElementById("event-description").innerHTML = `<p>${event.description}</p>`;

    // Update practical information
    document.getElementById("event-location").textContent = event.lieu;
    document.getElementById("event-datetime").textContent = `${event.jour} ${event.mois}`;

    // Show content and hide loading state
    loadingState.hidden = true;
    content.hidden = false;
  }

  // Load and display the event based on the URL id parameter
  function loadEventDetail() {
    // Read the id from the URL
    const params = new URLSearchParams(window.location.search);
    const eventId = parseInt(params.get("id"));

    // If no id found in the URL
    if (!eventId) {
      showError();
      return;
    }

    // Find the matching event in the data
    const event = evenementsFictifs.find(e => e.id === eventId);

    // If no matching event found
    if (!event) {
      showError();
      return;
    }

    // Display the found event
    renderEvent(event);
  }

  loadEventDetail();
});