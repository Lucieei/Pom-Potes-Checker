// Vérification que pomPotesData est défini
if (typeof pomPotesData === "undefined" || !Array.isArray(pomPotesData)) {
  console.error("pomPotesData non défini ou invalide. Veuillez inclure les données des compotes.");
}

// Sélection du conteneur principal
const container = document.getElementById("tasteList");

// Si pas de conteneur, ne rien faire (éviter erreur sur pages sans liste)
if (!container) {
  console.warn("Element #tasteList non trouvé sur cette page.");
} else {
  // Variable globale pour le filtre (valeur par défaut "tous")
  let filter = "tous";

  // Détecter la page et ajuster le filtre automatiquement
  const path = window.location.pathname;
console.log("Page détectée:", path);
if (path.includes("non-goutes.html")) {
  filter = "non-goutes";
} else if (path.includes("goutes.html")) {
  filter = "goutes";
} else {
  filter = "tous";
}
console.log("Filtre appliqué:", filter);




  console.log("Filtre appliqué:", filter);

  // Variable globale pour la recherche
  let searchTerm = "";

  // Fonction pour récupérer les données du localStorage
  function getStorage() {
    const data = localStorage.getItem("pomPotesStatus");
    try {
      return data ? JSON.parse(data) : {};
    } catch (e) {
      console.error("Erreur lors du parsing des données localStorage:", e);
      return {};
    }
  }

  // Fonction pour enregistrer les données dans le localStorage
  function setStorage(data) {
    localStorage.setItem("pomPotesStatus", JSON.stringify(data));
  }
  JSON.parse(localStorage.getItem("pomPotesStatus"))


  // Fonction pour créer un élément goûté/non goûté avec checkbox et étoiles
  function createTasteItem(pomPote, storage) {
    const item = document.createElement("div");
    item.className = "taste-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    // Par défaut, tasted = false si pas défini dans le stockage
    checkbox.checked = !!storage[pomPote.id]?.tasted;
    checkbox.id = `checkbox-${pomPote.id}`;

    const label = document.createElement("label");
    label.htmlFor = checkbox.id;
    label.textContent = pomPote.name;

    item.appendChild(checkbox);
    item.appendChild(label);

    // Fonction pour créer les étoiles
    function createRatingContainer() {
      const ratingContainer = document.createElement("div");
      ratingContainer.className = "rating";
      for (let i = 1; i <= 5; i++) {
        const star = document.createElement("span");
        star.className = "star";
        star.textContent = i <= (storage[pomPote.id]?.rating ?? 0) ? "★" : "☆";
        star.style.cursor = "pointer";
        star.addEventListener("click", () => {
          storage[pomPote.id] = storage[pomPote.id] || {};
          storage[pomPote.id].rating = i;
          setStorage(storage);

          // Met à jour l'affichage des étoiles
          [...ratingContainer.children].forEach((starElem, index) => {
            starElem.textContent = index < i ? "★" : "☆";
          });
        });
        ratingContainer.appendChild(star);
      }
      return ratingContainer;
    }

    // Si la checkbox est cochée au départ, crée et ajoute les étoiles
    if (checkbox.checked) {
      const ratingContainer = createRatingContainer();
      item.appendChild(ratingContainer);
    }

    checkbox.addEventListener("change", () => {
      storage[pomPote.id] = storage[pomPote.id] || {};
      storage[pomPote.id].tasted = checkbox.checked;
      if (!checkbox.checked) {
        storage[pomPote.id].rating = 0;
        // Supprime les étoiles si elles sont présentes
        const existingRating = item.querySelector(".rating");
        if (existingRating) {
          item.removeChild(existingRating);
        }
      } else {
        // Ajoute les étoiles si elles n'existent pas
        if (!item.querySelector(".rating")) {
          const ratingContainer = createRatingContainer();
          item.appendChild(ratingContainer);
        }
      }
      setStorage(storage);
      updateCounters();
      // Re-render pour que la suppression apparaisse dans les filtres (ex: page goutés)
      renderList(filter, sortSelect ? sortSelect.value : "alphabet", searchTerm);
    });

    return item;
  }

  // Fonction pour trier la liste
  function sortData(data, method) {
    const storage = getStorage();

    if (method === "alphabet") {
      return data.sort((a, b) => a.name.localeCompare(b.name));
    } else if (method === "note-desc") {
      return data.sort((a, b) => {
        const tastedA = storage[a.id]?.tasted ? 1 : 0;
        const tastedB = storage[b.id]?.tasted ? 1 : 0;
        if (tastedA !== tastedB) {
          // Goûtées en premier
          return tastedB - tastedA;
        }
        const ratingA = storage[a.id]?.rating ?? 0;
        const ratingB = storage[b.id]?.rating ?? 0;
        return ratingB - ratingA; // ordre décroissant
      });
    } else if (method === "note-asc") {
      return data.sort((a, b) => {
        const tastedA = storage[a.id]?.tasted ? 1 : 0;
        const tastedB = storage[b.id]?.tasted ? 1 : 0;
        if (tastedA !== tastedB) {
          // Goûtées en premier
          return tastedB - tastedA;
        }
        const ratingA = storage[a.id]?.rating ?? 0;
        const ratingB = storage[b.id]?.rating ?? 0;
        return ratingA - ratingB; // ordre croissant
      });
    }

    return data;
  }

  // Fonction pour filtrer selon le filtre global défini dans la page
 function filterData(data, filter) {
  const storage = getStorage();
  if (filter === "goutes") {
    return data.filter(p => storage[p.id]?.tasted === true);
  } else if (filter === "non-goutes") {
    return data.filter(p => storage[p.id]?.tasted !== true);
  } else {
    return data;
  }
}




  // Fonction pour filtrer selon la recherche
  function searchFilter(data, term) {
    if (!term) return data;
    const lowerTerm = term.toLowerCase();
    return data.filter(p => p.name.toLowerCase().includes(lowerTerm));
  }

  // Fonction pour mettre à jour les compteurs dans le nav
  function updateCounters() {
    const storage = getStorage();
    const countTous = pomPotesData.length;
    const countGoutes = Object.values(storage).filter(v => v.tasted).length;
    const countNonGoutes = countTous - countGoutes;

    const countTousElem = document.getElementById("count-tous");
    const countGoutesElem = document.getElementById("count-goutes");
    const countNonGoutesElem = document.getElementById("count-non-goutes");
    if (countTousElem) countTousElem.textContent = `(${countTous})`;
    if (countGoutesElem) countGoutesElem.textContent = `(${countGoutes})`;
    if (countNonGoutesElem) countNonGoutesElem.textContent = `(${countNonGoutes})`;
  }

  // Fonction pour afficher la liste
  function renderList(filter, sortMethod, searchTerm) {
    console.log("renderList appelé avec filtre:", filter);
    container.innerHTML = "";
    let filteredData = filterData([...pomPotesData], filter);
    filteredData = searchFilter(filteredData, searchTerm);
    filteredData = sortData(filteredData, sortMethod);
    const storage = getStorage();

    filteredData.forEach(pomPote => {
      const item = createTasteItem(pomPote, storage);
      container.appendChild(item);
    });
  }

  // Gestion du tri
  const sortSelect = document.getElementById("sortSelect");
  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      renderList(filter, sortSelect.value, searchTerm);
    });
  }

  // Gestion de la recherche
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      searchTerm = searchInput.value.trim();
      renderList(filter, sortSelect ? sortSelect.value : "alphabet", searchTerm);
    });
  }

  // Fonction pour changer le filtre via code (exemple)
  function setFilter(newFilter) {
    filter = newFilter;
    renderList(filter, sortSelect ? sortSelect.value : "alphabet", searchTerm);
  }

  // Initialisation
  updateCounters();
  renderList(filter, sortSelect ? sortSelect.value : "alphabet", searchTerm);
}

// Gestion du hamburger menu (hors conteneur)
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    const expanded = hamburger.getAttribute('aria-expanded') === 'true' || false;
    hamburger.setAttribute('aria-expanded', !expanded);
    navLinks.classList.toggle('active');
  });
}


const modeToggle = document.getElementById("modeToggle");
const body = document.body;

if (localStorage.getItem("darkMode") === "enabled") {
  body.classList.add("dark-mode");
  modeToggle.textContent = "☀️ Jour";
}

modeToggle.addEventListener("click", () => {
  if (body.classList.contains("dark-mode")) {
    body.classList.remove("dark-mode");
    modeToggle.textContent = "🌙 Nuit";
    localStorage.setItem("darkMode", "disabled");
  } else {
    body.classList.add("dark-mode");
    modeToggle.textContent = "☀️ Jour";
    localStorage.setItem("darkMode", "enabled");
  }
});
