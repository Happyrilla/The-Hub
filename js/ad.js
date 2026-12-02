function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Only run the 1-in-10 chance check and fetch if needed, 
// or put the chance check inside the fetch callback:
if (getRandomInt(1, 2) === 1) {
  fetch('../assets/ads/ads.json')
    .then(res => res.json())
    .then(data => {
      const adsCount = data.length;
      if (!adsCount) return;

      const basePath = window.location.hostname.endsWith(".github.io") ? "/The-Hub" : "";

      const container = document.createElement("div");
      container.classList.add("ad");
      container.setAttribute("role", "complementary");
      container.setAttribute("aria-label", "Advertisement");

      const ad = document.createElement("img");
      const adnum = getRandomInt(1, adsCount);
      ad.classList.add("ad-img");
      ad.alt = "Advertisement";
      ad.src = `${basePath}/assets/ads/${adnum}.png`;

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