function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

if (getRandomInt(1, 4) === 1) {
    const container = document.createElement("span")
    const ad = document.createElement("img")
    const close = document.createElement("img")
    container.classList.add("ad")
    close.classList.add("close-btn")
    close.innerText = "\u00D7"
    if (window.location.hostname.endsWith('.github.io')) {
        ad.src = `/The-Hub/assets/ads/${getRandomInt(1, 2)}.png`
    } else {
        ad.src = `/assets/ads/${getRandomInt(1, 2)}.png`
    }
    container.appendChild(ad)
    container.appendChild(close)
}