const { defineConfig } = require("cypress");

module.exports = defineConfig({
  // Générateur de rapport HTML
  reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    reportDir: "cypress/reports", // dossier où le rapport sera créé
    reportPageTitle: "Eco Bliss Bath - Rapport de tests",
    charts: true, // ajoute des graphiques au rapport
    embeddedScreenshots: true, // met les captures d'échec dans le rapport
    inlineAssets: true, // tout dans un seul fichier HTML
  },

  e2e: {
    baseUrl: "http://localhost:4200",
    setupNodeEvents(on, config) {
      // Active le générateur de rapport
      require("cypress-mochawesome-reporter/plugin")(on);
    },
  },
});