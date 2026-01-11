import { code2icon, code2desc } from "./src/ts/weathermaps";
import { renderError, renderLoading, renderSuccess, renderNoSearch } from "./src/ts/renders";
import { GeoResponse, WeatherResponse, Units } from "./src/ts/interfaces";
import { updateDailyForecast, updateHourlyForecast } from "./src/ts/updateforecast";
import { loadUnits, getUnits } from "./src/ts/units";

console.log("main.ts loaded");
// API
const API_GEO : string = "https://geocoding-api.open-meteo.com/v1/search";
const API_WEATHER : string = "https://api.open-meteo.com/v1/forecast";

let currentUnits: Units = loadUnits()
let currentCity = localStorage.getItem("city") || "Amman";

async function getData<T>(url: string): Promise<T> {
    const response = await fetch(url);
    if (!response.ok) {
        //renderError()
        throw new Error("API Error");
    }
    return response.json() as Promise<T>;
}

async function handleSearch(city: string): Promise<void> {
    currentCity = city
    renderLoading()
    try {
        console.log("in try inside handle search")
        const geoData = await getData<GeoResponse>(`${API_GEO}?name=${city}&count=1`);

        if (!geoData.results) {
            throw new Error("City not found");
        }

        const { latitude, longitude, name, country } = geoData.results[0];

        const unitParam = `&temperature_unit=${currentUnits.temperature === 'F' ? 'fahrenheit' : 'celsius'}&wind_speed_unit=${currentUnits.wind}&precipitation_unit=${currentUnits.precipitation === 'in' ? 'inch' : 'mm'}`;

        const weatherUrl = `${API_WEATHER}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,wind_speed_10m,weathercode&hourly=temperature_2m,weathercode&daily=temperature_2m_max,temperature_2m_min,weathercode&forecast_days=16&timezone=auto${unitParam}`;
        
        const weatherData = await getData<WeatherResponse>(weatherUrl);
        console.log("Before render success")
        renderSuccess()
        updateUI(weatherData, name, country);

    } 
    catch (err: unknown) {
        console.error(err);
        renderNoSearch()
    }
}

function updateUI(data: WeatherResponse, city: string, country: string): void {
    // Weather main
    const loc = document.querySelector<HTMLElement>('.w--main-loc');
    if (loc) loc.textContent = `${city}, ${country}`;

    const date = document.querySelector<HTMLElement>('.w--main-date');
    if (date) {
        const now = new Date();
        const formattedDate = new Intl.DateTimeFormat('en-US', {weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',}).format(now);
        date.textContent = formattedDate;
    }
    // Weather main icon
    const mainIcon = document.querySelector<HTMLImageElement>('.w--main-icon');
    if (mainIcon){
        const iconFile = code2icon[data.current.weathercode];
        mainIcon.src = `assets/images/${iconFile}`;
        mainIcon.alt = code2desc[data.current.weathercode]
    }

    // Weather temp
    const mainTemp = document.querySelector<HTMLElement>('.w--main-temp-val');
    if (mainTemp) {
        mainTemp.textContent = Math.round(data.current.temperature_2m) + "°";
    }

    // Weather Details
    // Feels like
    const feels = document.querySelector<HTMLElement>('#detail-feels');
    if (feels) {
        feels.textContent = Math.round(data.current.apparent_temperature) + "°";
    }

    // Humidity
    const humidity = document.querySelector<HTMLElement>('#detail-hum');
    if (humidity) {
        humidity.textContent = data.current.relative_humidity_2m + "%";
    }

    // Wind
    const wind = document.querySelector<HTMLElement>('#detail-wind');
    if (wind) {
        wind.textContent = data.current.wind_speed_10m + 
            (currentUnits.wind === 'kmh' ? " km/h" : " mph");
    }

    // Precipitation
    const precip = document.querySelector<HTMLElement>('#detail-precip');
    if (precip) {
        precip.textContent = data.current.precipitation + 
            (currentUnits.precipitation === 'mm' ? " mm" : " in");
    }

    updateDailyForecast(data);

    const dayDropDown = document.querySelector<HTMLSelectElement>(".fc--dropdown");
    if (dayDropDown){
        dayDropDown.selectedIndex = 0;
        updateHourlyForecast(data, 0);

        dayDropDown.addEventListener("change", () => {
            const dayVal: number = Number(dayDropDown.value);
            updateHourlyForecast(data, dayVal);
        });
    }
}

const menu = document.querySelector<HTMLElement>(".dropdown-menu");
if (menu) {
    menu.addEventListener("change", () => {
        currentUnits = getUnits();  
        localStorage.setItem("units", JSON.stringify(currentUnits));
        handleSearch(currentCity);           
    });
}

const imperialBtn = document.querySelector<HTMLElement>(".imperial-btn");
if (imperialBtn) {
    imperialBtn.addEventListener("click", () => {
        currentUnits = {
            temperature: 'F',
            wind: 'mph',
            precipitation: 'in'
        };  
        localStorage.setItem("units", JSON.stringify(currentUnits));
        handleSearch(currentCity); 
        if (menu) {
        const temperatureInput = menu.querySelector<HTMLInputElement>('input[name="temperature"]:checked');
        const windInput = menu.querySelector<HTMLInputElement>('input[name="wind"]:checked');
        const precipitationInput = menu.querySelector<HTMLInputElement>('input[name="precip"]:checked');
        if (temperatureInput) temperatureInput.checked = false;
        if (windInput) windInput.checked = false;
        if (precipitationInput) precipitationInput.checked = false;
        
    }

    });
}

handleSearch(currentCity)

const unitBtn = document.querySelector<HTMLButtonElement>(".unit-btn");
const dropdownMenu = document.querySelector<HTMLElement>(".dropdown-menu");

if (unitBtn && dropdownMenu) {
    unitBtn.addEventListener("click", () => {
        dropdownMenu.classList.toggle("hidden");
    });
}

const searchForm = document.querySelector<HTMLFormElement>(".home--search");
const searchInput = document.querySelector<HTMLInputElement>(".search-input");

if (searchForm && searchInput) {
    searchForm.addEventListener("submit", (e) => {
        e.preventDefault(); 

        const city = searchInput.value.trim();
        if (!city) return;
        currentCity = city
        localStorage.setItem("city", city);
        handleSearch(city);
    });
}
