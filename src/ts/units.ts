import { Units } from "./interfaces";

export function loadUnits(): Units {
    const stored = localStorage.getItem("units");

    if (!stored) {
        return {
            temperature: 'C',
            wind: 'kmh',
            precipitation: 'mm'
        };
    }

    return JSON.parse(stored) as Units;
}

export function getUnits(): Units {
    const menu = document.querySelector<HTMLElement>(".dropdown-menu");
    if (!menu) {
        return { temperature: 'C', wind: 'kmh', precipitation: 'mm' };
    }

    const temperatureInput = menu.querySelector<HTMLInputElement>('input[name="temperature"]:checked');
    let temperature: Units['temperature']
    if (temperatureInput) {
        temperature = temperatureInput.value as Units['temperature'];
    } 
    else { temperature = 'C';}

    const windInput = menu.querySelector<HTMLInputElement>('input[name="wind"]:checked');
    let wind: Units['wind'];
    if (windInput) {
        wind = windInput.value as Units['wind'];
    } 
    else {wind = 'kmh';}

    const precipitationInput = menu.querySelector<HTMLInputElement>('input[name="precip"]:checked');
    let precipitation: Units['precipitation'];
    if (precipitationInput) {
        precipitation = precipitationInput.value as Units['precipitation'];
    } 
    else {precipitation = 'mm';}

    return { temperature, wind, precipitation };
}