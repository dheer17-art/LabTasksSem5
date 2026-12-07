const searchForm = document.getElementById("searchForm");
const countryInput = document.getElementById("countryInput");
const statusEl = document.getElementById("status");
const universityList = document.getElementById("universityList");

searchForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const country = countryInput.value.trim();
  if (!country) return;

  statusEl.textContent = `Fetching universities in "${country}"...`;
  universityList.innerHTML = "";

  try {
    const endpoint = `http://universities.hipolabs.com/search?country=${encodeURIComponent(country)}`;
    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const universities = await response.json();

    if (universities.length === 0) {
      statusEl.textContent = `No universities found for "${country}". Try checking the spelling.`;
      return;
    }

    statusEl.textContent = `Found ${universities.length} universities in ${country}:`;

    universities.slice(0, 50).forEach((uni) => {
      const li = document.createElement("li");
      li.className = "university-card";

      const website = uni.web_pages && uni.web_pages[0] ? uni.web_pages[0] : "#";
      const stateInfo = uni["state-province"] ? ` • ${uni["state-province"]}` : "";

      li.innerHTML = `
        <div>
          <h3>${uni.name}</h3>
          <span>${uni.country}${stateInfo}</span>
        </div>
        <a href="${website}" target="_blank" rel="noopener noreferrer">${website}</a>
      `;
      universityList.appendChild(li);
    });
  } catch (error) {
    statusEl.textContent = `Failed to fetch data: ${error.message}`;
  }
});
