const pomPotesData = [
  // Classiques sans sucre ajoutés
  { id: 1, name: "Pomme nature", tasted: false, rating: 0 },
  { id: 2, name: "Pomme - Fraise", tasted: false, rating: 0 },
  { id: 3, name: "Pomme - Banane", tasted: false, rating: 0 },
  { id: 4, name: "Pomme - Poire", tasted: false, rating: 0 },
  { id: 5, name: "Pomme - Pêche", tasted: false, rating: 0 },
  { id: 6, name: "Pomme - Abricot", tasted: false, rating: 0 },
  { id: 7, name: "Pomme - Framboise", tasted: false, rating: 0 },
  { id: 8, name: "Pomme - Mangue", tasted: false, rating: 0 },
  { id: 9, name: "Pomme - Ananas", tasted: false, rating: 0 },
  { id: 10, name: "Pomme - Brugnon", tasted: false, rating: 0 },
  { id: 11, name: "Pomme - Banane - Fraise", tasted: false, rating: 0 },
  { id: 12, name: "Pomme - Cerise", tasted: false, rating: 0 },
  { id: 13, name: "Pomme - Ananas", tasted: false, rating: 0 },
  { id: 14, name: "Pomme - Myrtille", tasted: false, rating: 0 },
  { id: 15, name: "Pomme - Reine-claude", tasted: false, rating: 0 },
  { id: 16, name: "Pomme - Pêche blanche", tasted: false, rating: 0 },
  { id: 17, name: "Pomme - Mûre", tasted: false, rating: 0 },

  // Bio
  { id: 18, name: "Pomme nature BIO ", tasted: false, rating: 0 },
  { id: 19, name: "Pomme - Poire BIO", tasted: false, rating: 0 },
  { id: 20, name: "Pomme - Abricot BIO", tasted: false, rating: 0 },
  { id: 21, name: "Pomme - Fraise BIO", tasted: false, rating: 0 },
  { id: 22, name: "Pomme - Pêche - brugnon BIO", tasted: false, rating: 0 },
  { id: 23, name: "Pomme - Banane - vanille BIO", tasted: false, rating: 0 },
  { id: 24, name: "Pomme - Framboise BIO", tasted: false, rating: 0 },
  { id: 25, name: "Pomme - Mirabelle BIO", tasted: false, rating: 0 },

  // Les vitaminés
  { id: 26, name: "Pomme - Fraise - Gelée royale", tasted: false, rating: 0 },
  { id: 27, name: "Pomme - Abricot - Brugnon", tasted: false, rating: 0 },
  { id: 28, name: "Pomme - Banane - Passion", tasted: false, rating: 0 },
  { id: 29, name: "Pomme - Poire - Kiwi", tasted: false, rating: 0 },
  { id: 30, name: "Pomme - Mangue - Banane - Kiwi - Orange", tasted: false, rating: 0 },

  // Les fruits de nos régions
  { id: 31, name: "Pomme de France - Poire de Rhône-Alpes", tasted: false, rating: 0 },
  { id: 32, name: "Pomme de France - Irabelle de Lorraine", tasted: false, rating: 0 },
  { id: 33, name: "Pomme de France - Châtaignes d'Ardèche", tasted: false, rating: 0 },
  { id: 34, name: "Pomme de France - Abricot de Rhone-Alpes", tasted: false, rating: 0 },
  { id: 35, name: "Pomme de France - Pêche de Rhone-Alpes", tasted: false, rating: 0 },

  // Les 5 fruits
  { id: 36, name: "Pomme - Goyave - Mangue - Ananas - Passion", tasted: false, rating: 0 },
  { id: 37, name: "Pomme - Pêche de vigne - Prune - Myrtille - Mûre", tasted: false, rating: 0 },
  { id: 38, name: "Pomme - Poire - Pêche blanche - Banane - Fruit du dragon", tasted: false, rating: 0 },
  { id: 39, name: "Pomme - Kiwi - Poire - Prune - Raisin", tasted: false, rating: 0 },
  { id: 40, name: "Pomme - Abricot - Pêche - Poire - Banane", tasted: false, rating: 0 },
  { id: 41, name: "Pomme - Fraise - Framboise - Myrtille - Cerise", tasted: false, rating: 0 },
  { id: 42, name: "Pomme - Framboise - Goyave - Litchi - Fruit du dragon", tasted: false, rating: 0 },
  { id: 43, name: "Pomme - Mangue - Pêche - Abricot - Figue de barbarie", tasted: false, rating: 0 },

  // Les battle de fruits
  { id: 44, name: "Pomme - Framboise - Mûre", tasted: false, rating: 0 },
  { id: 45, name: "Pomme - Framboise - Passion", tasted: false, rating: 0 },
  { id: 46, name: "Pomme - Abricot - Mirabelle", tasted: false, rating: 0 },
  { id: 47, name: "Pomme - Abricot - Pêche", tasted: false, rating: 0 },
  { id: 48, name: "Pomme - Ananas - Grenade", tasted: false, rating: 0 },
  { id: 49, name: "Pomme - Ananas - Kiwi", tasted: false, rating: 0 },
  { id: 50, name: "Pomme - Fraise - Cassis", tasted: false, rating: 0 },

  // Les recettes du monde
  { id: 51, name: "Pomme - Framboise - Touche de Litchi", tasted: false, rating: 0 },
  { id: 52, name: "Pomme - Ananas - Touche de Coco", tasted: false, rating: 0 },
  { id: 53, name: "Pomme - Mirabelle - Touche de Figue de barbarie", tasted: false, rating: 0 },
  { id: 54, name: "Pomme - Pêche - Touche de Kiwi jaune", tasted: false, rating: 0 },
  { id: 55, name: "Pomme - Mangue - Touche de Papaye", tasted: false, rating: 0 },
  { id: 56, name: "Pomme - Fraise - Touche de Citron vert", tasted: false, rating: 0 },
  { id: 57, name: "Pomme - Passion - Fruit du dragon", tasted: false, rating: 0 },

  // Les p'tits explorateurs
  { id: 58, name: "Pomme - Abricot - Poire", tasted: false, rating: 0 },
  { id: 59, name: "Pomme - Pêche - Framboise", tasted: false, rating: 0 },
  { id: 60, name: "Pomme - Fraise - Grenade", tasted: false, rating: 0 },
  { id: 61, name: "Pomme - Fraise - Myrtille", tasted: false, rating: 0 },
  { id: 62, name: "Pomme - Mûre - Myrtille", tasted: false, rating: 0 },
  { id: 63, name: "Pomme - Brugnon - Abricot", tasted: false, rating: 0 },
  { id: 64, name: "Pomme - Banane - Vanille", tasted: false, rating: 0 },
  { id: 65, name: "Pomme - Pêche - Fruit du dragon", tasted: false, rating: 0 },

  // Les 4 saisons
  { id: 66, name: "Pomme - Pêche - Touche de Carotte", tasted: false, rating: 0 },
  { id: 67, name: "Pomme - Fraise - Touche de Betterave", tasted: false, rating: 0 },
  { id: 68, name: "Pomme - Pêche - Touche de Carotte", tasted: false, rating: 0 },
  { id: 69, name: "Pomme - Mangue - Touche de Carotte", tasted: false, rating: 0 },
  { id: 70, name: "Pomme - Banane - Touche de Passion", tasted: false, rating: 0 },
  { id: 71, name: "Pomme - Poire - Touche de Carotte", tasted: false, rating: 0 },
  { id: 72, name: "Pomme - Fraise - Touche de Tomate", tasted: false, rating: 0 },
  { id: 73, name: "Pomme - Mûre - Touche de Betterave", tasted: false, rating: 0 },
  { id: 74, name: "Pomme - Banane - Touche de Potiron", tasted: false, rating: 0 }
];