import "./style.css";
import "@hotwired/turbo";
import { AutoInit, configure, Registry, EventBus, Theme } from '@anilla/ui';

const handler = (e) => console.log(e);

// ─── Turbo Configuration ────────────────────────────────────────────────────
Turbo.session.drive = true;

// ─── Page Lifecycle Hooks ────────────────────────────────────────────────────

/**
 * turbo:before-render — fires before rendering the page.
 */
document.addEventListener("turbo:before-render", () => {
    console.log("[Turbo] Page before rendered");
    document.documentElement.removeEventListener('ui:change', handler);
    // Registry.getAll().forEach((instance) => instance.destroy());
});

/**
 * turbo:load fires on initial page load AND after every Turbo navigation.
 * Treat it as DOMContentLoaded for every visit.
 */
document.addEventListener("turbo:load", () => {
    console.log("[Turbo] Page loaded:", window.location.pathname);

    const theme = new Theme('html', {
        trigger: '[theme-trigger]'
    });

    // theme.on('change', (e) => console.log(e));

    document.documentElement.addEventListener('ui:change', handler);
    // theme.destroy();

    // 1. Configure the library (optional — before anything else)
    configure({ debug: true, logLevel: 'error' });

    // 2. Register components with AutoInit
    // AutoInit.registerAll([Theme]);

    // 3. Scan the DOM (or use autoInit: true in configure to do this automatically)
    AutoInit.init();

    console.log(Registry.debug());
    console.log(theme.domEvents);
});

/**
 * turbo:before-visit — fires before Turbo navigates away from the current page.
 */
document.addEventListener("turbo:before-visit", (event) => {
    console.log("[Turbo] Navigating to:", event.detail.url);
});

/**
 * turbo:render — fires after Turbo renders a new page body.
 * Re-initialise third-party libraries here if they touch the DOM.
 */
document.addEventListener("turbo:render", () => {
    console.log("[Turbo] Page rendered");
});