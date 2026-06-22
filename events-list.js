


//Function Show events


document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("events-grid");
  const loadingState = document.getElementById("loading-state");
  const errorState = document.getElementById("error-state");
  const emptyState = document.getElementById("empty-state");
  const retryBtn = document.getElementById("retry-btn");

  // Function to create an event card element
  function createEventCard(event) {
    const li = document.createElement("li");
    li.className = "event-card";

    const a = document.createElement("a");
    a.href = `event-detail.html?id=${event.id}`;
    a.className = "event-card__link";

    // Media
    const mediaDiv = document.createElement("div");
    mediaDiv.className = "event-card__media";

    const picture = document.createElement("picture");
    const source = document.createElement("source");
    source.srcset = `${event.image}?fm=webp`;
    source.type = "image/webp";
    picture.appendChild(source);

    const img = document.createElement("img");
    img.src = event.image;
    img.alt = event.imageAlt;
    img.width = 800;
    img.height = 600;
    img.loading = "lazy";
    picture.appendChild(img);

    mediaDiv.appendChild(picture);

    // Date badge
    const dateSpan = document.createElement("span");
    dateSpan.className = "event-card__date";
    dateSpan.setAttribute("aria-hidden", "true");
    dateSpan.innerHTML = `<span class="day">${event.jour}</span>${event.mois}`;

    mediaDiv.appendChild(dateSpan);

    a.appendChild(mediaDiv);

    // Body
    const bodyDiv = document.createElement("div");
    bodyDiv.className = "event-card__body";

    const category = document.createElement("span");
    category.className = "eyebrow event-card__category";
    category.textContent = event.categorie;
    bodyDiv.appendChild(category);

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

  // hide all states first
  function renderEvents(events) {
    // hide all states first
    loadingState.hidden = true;
    errorState.hidden = true;
    emptyState.hidden = true;

    if (!events || events.length === 0) {
      emptyState.hidden = false;
      return;
    }

    // empty the grid before adding new cards
    grid.innerHTML = "";

    // Create and append cards for each event
    events.forEach(event => {
      const card = createEventCard(event);
      grid.appendChild(card);
    });
  }

  // Display the events from the fictitious data
  renderEvents(evenementsFictifs);

  // Retry button click handler api
  retryBtn?.addEventListener("click", () => {
    renderEvents(evenementsFictifs);
  });
});