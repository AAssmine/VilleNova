
const evenementsFictifs = [
  {
    id: 1,
    titre: "Festival des Lumières",
    jour: "24",
    mois: "JUIN",
    categorie: "Musique",
    lieu: "Parc des Berges, Nova",
    // éco-conception
    image: "assets/festival.webp",
    imageAlt: "Concert en plein air avec foule devant une scène éclairée"
  },
  {
    id: 2,
    titre: "Exposition Art Moderne",
    jour: "30",
    mois: "JUIN",
    categorie: "Exposition",
    lieu: "Musée de Nova",
    image: "assets/Exposition.webp",
    imageAlt: "Salle d'exposition avec des tableaux colorés"
  },
  {
    id: 3,
    titre: "Atelier Peinture Enfants",
    jour: "05",
    mois: "JUILLET",
    categorie: "Atelier",
    lieu: "Médiathèque centrale",
    image: "assets/ateliers.webp",
    imageAlt: "Enfants peignant autour d'une table"
  },
  {
    id: 4,
    titre: "Marché Artisanal d'Été",
    jour: "14",
    mois: "JUILLET",
    categorie: "Marché",
    lieu: "Place de la République",
    image: "assets/marche.webp",
    imageAlt: "Stands colorés d'un marché artisanal en plein air"
  },
  {
    id: 5,
    titre: "Cinéma en Plein Air",
    jour: "20",
    mois: "JUILLET",
    categorie: "Cinéma",
    lieu: "Jardins du Château",
    image: "assets/cine.webp",
    imageAlt: "Projection cinéma en plein air avec spectateurs"
  }
];


// =============================================
// ÉTAPE 2 — Fonction pour afficher les événements
// =============================================

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("events-grid");
  const loadingState = document.getElementById("loading-state");
  const errorState = document.getElementById("error-state");
  const emptyState = document.getElementById("empty-state");
  const retryBtn = document.getElementById("retry-btn");

  // Bonne pratique : fonction pure qui crée une carte sans effets secondaires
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

  // Vide et remplit la grille
  function renderEvents(events) {
    // Masquer tous les états
    loadingState.hidden = true;
    errorState.hidden = true;
    emptyState.hidden = true;

    if (!events || events.length === 0) {
      emptyState.hidden = false;
      return;
    }

    // Vider la grille des anciennes cartes
    grid.innerHTML = "";

    // Créer et ajouter chaque carte
    events.forEach(event => {
      const card = createEventCard(event);
      grid.appendChild(card);
    });
  }

  // Affichage les données fictives
  renderEvents(evenementsFictifs);

  // Gestion du bouton réessayer (avec l'API)
  retryBtn?.addEventListener("click", () => {
    renderEvents(evenementsFictifs);
  });
});