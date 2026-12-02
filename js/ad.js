function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

if (getRandomInt(1, 10) === 1) {
  fetch('../assets/ads/ads.json')
    .then(res => res.json())
    .then(data => {
      if (!data || data.length === 0) return;

      const randomIndex = getRandomInt(0, data.length - 1);
      const adSource = data[randomIndex];

      const container = document.createElement("div");
      container.classList.add("ad");
      container.setAttribute("role", "complementary");
      container.setAttribute("aria-label", "Advertisement");

      const ad = document.createElement("img");
      ad.classList.add("ad-img");
      ad.alt = "Advertisement";
      
      if (adSource.startsWith("http://") || adSource.startsWith("https://")) {
        ad.src = adSource;
      } else {
        const basePath = window.location.hostname.endsWith(".github.io") ? "/The-Hub" : "";
        const fileName = /\.[a-z0-9]+$/i.test(adSource) ? adSource : `${adSource}.png`;
        ad.src = `${basePath}/assets/ads/${fileName}`;
      }

      const close = document.createElement("button");
      close.type = "button";
      close.classList.add("close-btn");
      close.setAttribute("aria-label", "Close advertisement");
      close.textContent = "\u00D7";
      close.addEventListener("click", () => container.remove());

      container.appendChild(ad);
      container.appendChild(close);
      document.body.appendChild(container);
    })
    .catch(err => console.error("Failed to load ads:", err));
}