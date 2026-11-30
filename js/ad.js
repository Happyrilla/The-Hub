function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
const num1 = getRandomInt(1, 4)
console.log(num1)

if (num1 === 1) {
    const num2 = getRandomInt(1, 2)
    console.log(num2)
    const container = document.createElement("span")
    const ad = document.createElement("img")
    const close = document.createElement("img")
    container.classList.add("ad")
    close.classList.add("close-btn")
    close.innerText = "\u00D7"
    if (window.location.hostname.endsWith('.github.io')) {
        ad.src = `/The-Hub/assets/ads/${num2}.png`
    } else {
        ad.src = `/assets/ads/${num2}.png`
    }
    container.appendChild(ad)
    container.appendChild(close)
    document.body.appendChild(container)
}