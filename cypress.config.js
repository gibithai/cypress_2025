const { defineConfig } = require("cypress");
const fs = require("fs");
const { exec } = require("child_process");
const path = require("path");
const pdf = require("pdf-parse");

module.exports = defineConfig({
  defaultCommandTimeout: 5000,
  viewportHeight: 1320,
  viewportWidth: 1280,
  defaultCommandTimeout: 50000,
  requestTimeout: 30000,
  responseTimeout: 30000,
  pageLoadTimeout: 30000,
  chromeWebSecurity: false,
  screenshotOnRunFailure: true,
  experimentalMemoryManagement: true,
  downloadsFolder: "cypress/downloads",

  env: {
    adminUrl: "https://qa-backend.fundingpips.dev/",
  },

  e2e: {
    setupNodeEvents(on, config) {
      on("task", {
        extractTextFromInvoice(filePath) {
          const absolutePath = path.resolve(filePath);
          const dataBuffer = fs.readFileSync(absolutePath);
          return pdf(dataBuffer).then((data) => data.text);
        },
        downloadedFile(downloadsFolder) {
          return fs.readdirSync(downloadsFolder);
        },
      });
      on("task", {
        deleteAllFile(directory) {
          if (fs.existsSync(directory)) {
            const downloadFiles = fs.readdirSync(directory);
            downloadFiles.forEach((file) => {
              fs.rmSync(`${directory}/${file}`);
            });
            return null;
          }
        },
        downloadedFile(directory) {
          return fs.readdirSync(directory);
        },
      });

      on("task", {
        extractTextFromPNGCertificate(imagePath) {
          return new Promise((resolve, reject) => {
            exec(`tesseract ${imagePath} stdout`, (error, stdout) => {
              if (error) return reject(error);
              resolve(stdout.trim());
            });
          });
        },
      });

      on("task", {
        extractTextFromPDFCertificate(pdfPath) {
          return new Promise((resolve, reject) => {
            // Convert PDF to PNG using pdftoppm
            const outputImagePath = pdfPath.replace(".pdf", "");
            exec(`pdftoppm -png ${pdfPath} ${outputImagePath}`, (error) => {
              if (error) return reject(error);

              // Run Tesseract on the first page of the PDF (assuming single-page PDF)
              const firstPageImage = `${outputImagePath}-1.png`;
              exec(`tesseract ${firstPageImage} stdout`, (error, stdout) => {
                if (error) return reject(error);

                // Clean up the generated image file (optional)
                fs.unlinkSync(firstPageImage);

                resolve(stdout.trim());
              });
            });
          });
        },
      });
    },
    baseUrl: "https://qa.fundingpips.dev/",
  },
});
