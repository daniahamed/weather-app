export function renderError(): void{
    const errorOverlay = document.querySelector<HTMLElement>('.error-overlay')
    const homeSection = document.querySelector<HTMLElement>('.home');
    const weatherSection = document.querySelector<HTMLElement>('.weather');

    if (errorOverlay) {
        errorOverlay.style.display = 'flex';
    }

    if (homeSection) {
        homeSection.style.display = 'none';
    }

    if (weatherSection) {
        weatherSection.style.display = 'none';
    }
}

export function renderNoSearch(): void{
    const noSearchOverlay = document.querySelector<HTMLElement>('.noSearch-overlay');
    const weatherSection = document.querySelector<HTMLElement>('.weather');

    if (noSearchOverlay) {
        noSearchOverlay.style.display = 'flex';
    }

    if (weatherSection) {
        weatherSection.style.display = 'none';
    }
}

export function renderLoading(): void {
    const loadOverlay = document.querySelector<HTMLElement>('.load-overlay');
    const weatherMain = document.querySelector<HTMLElement>('.weather--main');

    if (loadOverlay) {
        loadOverlay.style.display = 'block';
    }

    if (weatherMain) {
        weatherMain.style.display = 'none';
    }

}
export function renderSuccess(): void {
    const errorOverlay = document.querySelector<HTMLElement>('.error-overlay');
    const homeSection = document.querySelector<HTMLElement>('.home');
    const weatherSection = document.querySelector<HTMLElement>('.weather');
    const loadOverlay = document.querySelector<HTMLElement>('.load-overlay');
    const weatherMain = document.querySelector<HTMLElement>('.weather--main');
    const noSearchOverlay = document.querySelector<HTMLElement>('.noSearch-overlay');

    if (errorOverlay) {
        errorOverlay.style.display = 'none';
    }

    if (homeSection) {
        homeSection.style.display = 'block';
    }

    if (weatherSection) {
        weatherSection.style.display = 'flex';
    }
    
    if (loadOverlay) {
        loadOverlay.style.display = 'none';
    }

    if (weatherMain) {
        weatherMain.style.display = 'flex';
    }

    if (noSearchOverlay) {
        noSearchOverlay.style.display = 'none';
    }
    console.log("render success")
}