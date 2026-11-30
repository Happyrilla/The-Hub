function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

if (getRandomInt(1, 4) === 1) {
    const ad = document.createElement("img")
    ad.classList.add("ad")
    if (window.location.hostname.endsWith('.github.io')) {
        ad.src = `/The-Hub/assets/ads/${getRandomInt(1, 2)}.png`
    } else {
        ad.src = `/assets/ads/${getRandomInt(1, 2)}.png`
    }
    document.body.appendChild(ad)
}