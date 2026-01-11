import { WeatherResponse } from "./interfaces";
import { code2desc, code2icon } from "./weathermaps";

function getCurrentDayIndex(dailyTimes: string[]): number {
    const now = new Date();

    return dailyTimes.findIndex(time => {
        const t = new Date(time);
        return (
            t.getFullYear() === now.getFullYear() &&
            t.getMonth() === now.getMonth() &&
            t.getDate() === now.getDate() 
        );
    });
}

export function updateDailyForecast (data: WeatherResponse){
    const currentDayIndex = getCurrentDayIndex(data.daily.time);

    if (currentDayIndex === -1){
        console.warn("Couldn't find today index in daily.time");
        return;
    }

    // Loop to fill day cards with data
    for( let i = 0; i < 7; i++){
        let dayIndex = currentDayIndex + i;

        const dayCard = document.querySelector(`#day${i + 1}`);
        const dayOpt = document.querySelector(`#day-opt${i}`);
        if (!dayCard) continue;

        const date = new Date(data.daily.time[dayIndex]);

        // Day
        const dayLabel = date.toLocaleDateString("en-US", {weekday: "short",});
        const dayLabelLong = date.toLocaleDateString("en-US", {weekday: "long",});
        if (dayOpt){
            dayOpt.textContent = dayLabelLong
        }
        
        const dayName = dayCard.querySelector<HTMLElement>(".fc--day-name");
        if (dayName){
            dayName.textContent = dayLabel
        }
        
        // Icon
        const weatherCode = data.daily.weathercode[dayIndex];
        const iconFile = code2icon[weatherCode];
        const iconAlt = code2desc[weatherCode];
        const icon = dayCard.querySelector<HTMLImageElement>(".fc--day-img");
        if (icon) {
            icon.src = `assets/images/${iconFile}`;
            icon.alt = `${dayLabel}: ${iconAlt}`;
        }   
        
        // Max Temp
        const maxTemp = dayCard.querySelector<HTMLElement>(".max-temp");
        if (maxTemp){
            maxTemp.textContent = `${Math.round(data.daily.temperature_2m_max[dayIndex])}°`;
        }

        // Min Temp
        const minTemp = dayCard.querySelector<HTMLElement>(".min-temp");
        if (minTemp){
            minTemp.textContent = `${Math.round(data.daily.temperature_2m_min[dayIndex])}°`
        }
    }
}

function getCurrentHourIndex(hourlyTimes: string[]): number {
    const now = new Date();

    return hourlyTimes.findIndex(time => {
        const t = new Date(time);
        return (
        t.getFullYear() === now.getFullYear() &&
        t.getMonth() === now.getMonth() &&
        t.getDate() === now.getDate() &&
        t.getHours() === now.getHours()
        );
    });
}

export function updateHourlyForecast(data: WeatherResponse, dayIndex: number): void { // day index used for filtering
    const HOURS_PER_DAY = 24;

    const currentHourIndex = getCurrentHourIndex(data.hourly.time);
    if (currentHourIndex === -1) {
        console.warn("Couldn't find current hour index in hourly.time");
        return;
    }

    // if today start from current hour else start from 12am
    const startIndex = dayIndex === 0 ? currentHourIndex : 0 + dayIndex * HOURS_PER_DAY;

    for (let i = 0; i < HOURS_PER_DAY; i++) {
        const hourCard = document.getElementById(`hour${i}`);
        if (!hourCard) continue;

        const hourIndex = startIndex + i;
        const time = data.hourly.time[hourIndex];

        // Hour
        const hourLabel = new Date(time).toLocaleTimeString("en-US", {hour: "numeric",hour12: true,});
        const hour = hourCard.querySelector<HTMLElement>(".fc-hours-time");
        if (hour){
            hour.textContent = `${hourLabel}`;
        }

        // Icon
        const weatherCode = data.hourly.weathercode[hourIndex];
        const iconFile = code2icon[weatherCode];
        const iconAlt = code2desc[weatherCode];
        const img = hourCard.querySelector<HTMLImageElement>(".fc--hours-img");
        if (img) {
            img.src = `assets/images/${iconFile}`;
            img.alt = `${hourLabel}: ${iconAlt}`;
        }

        // Temp
        const temp = hourCard.querySelector<HTMLElement>(".fc--hours-temp");
        if (temp){
            temp.textContent = `${Math.round(data.hourly.temperature_2m[hourIndex])}°`;
        } 
    }
}