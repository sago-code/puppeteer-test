export default {
  testTimeout: 30000, // 30s
  reporters: [
    "default",
    ["jest-html-reporter", {
      pageTitle: "Reporte de Pruebas Puppeteer",
      outputPath: "report.html",
      includeFailureMsg: true
    }]
  ]
};
