function search(value) {
  const searchInput = document.querySelector(".searchbar") || document.getElementById("search");
  const searchbarVal = (value ?? searchInput?.value ?? "").toLowerCase().trim();
  const games = document.getElementsByClassName("gamesy");

  for (let i = 0; i < games.length; i++) {
    const name = (games[i].dataset.name || "").toLowerCase();
    games[i].style.display = name.includes(searchbarVal) ? "inline-block" : "none";
  }
}

fetch('../assets/games.json')
  .then(response => {
    if (!response.ok) throw new Error(`Failed to load games: ${response.status}`);
    return response.json();
  })
  .then(games => {
    const container = document.querySelector('.games');
    if (!container) return;

    games.forEach(game => {
      const a = document.createElement('a');
      a.href = "../games and ruffle/" + game.link;
      const i = document.createElement('img');
      i.src = "../games and ruffle/" + game.image;
      i.alt = game.name;
      i.className = 'gamesy';
      i.dataset.name = game.name;
      i.setAttribute('data-tilt', '');
      a.appendChild(i);
      container.appendChild(a);
    });

    if (window.VanillaTilt) {
      window.VanillaTilt.init(container.querySelectorAll('[data-tilt]'));
    }

    if (typeof updateGameCountLabel === 'function') updateGameCountLabel();
  })
  .catch(error => console.error(error));
