export interface GeoResult {
    latitude: number;
    longitude: number;
    name: string;
    country: string;
}

export interface GeoResponse {
    results?: GeoResult[];
}


export interface WeatherResponse {
    current: {
        temperature_2m: number;
        apparent_temperature: number;
        relative_humidity_2m: number;
        precipitation: number;
        wind_speed_10m: number;
        weathercode: number;
    };

    daily: {
        time: string[];                   
        temperature_2m_max: number[];    
        temperature_2m_min: number[];    
        weathercode: number[];           
    };

    hourly: {
        time: string[];      
        temperature_2m: number[];
        weathercode: number[];
    };
}

export interface Units {
    temperature: 'C' | 'F';
    wind: 'kmh' | 'mph';
    precipitation: 'mm' | 'in';
}
