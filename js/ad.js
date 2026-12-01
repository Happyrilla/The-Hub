function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

if (getRandomInt(1, 4) === 1) {
    const basePath = window.location.hostname.endsWith(".github.io") ? "/The-Hub" : "";

    const container = document.createElement("div");
    container.classList.add("ad");
    container.setAttribute("role", "complementary");
    container.setAttribute("aria-label", "Advertisement");

    const ad = document.createElement("img");
    ad.classList.add("ad-img");
    ad.alt = "Advertisement";
    ad.src = `${basePath}/assets/ads/${getRandomInt(1, 2)}.png`;

    const close = document.createElement("button");
    close.type = "button";
    close.classList.add("close-btn");
    close.setAttribute("aria-label", "Close advertisement");
    close.textContent = "\u00D7";
    close.addEventListener("click", () => container.remove());

    container.appendChild(ad);
    container.appendChild(close);
    document.body.appendChild(container);
}
