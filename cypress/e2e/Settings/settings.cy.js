import Settings from "../../pages/Settings/settingsPO";

const page = new Settings();
const firstUser = Cypress.env("userCredentials");

describe("Test Scenarios for Settings Page", () => {
  before(() => {
    cy.Login(firstUser);
    cy.visit("/settings");
    page.resetProfileData();
  });

  beforeEach(() => {
    cy.session("login-session", () => {
      cy.Login(firstUser);
    });
    cy.visit("/settings");
  });

  Cypress.on("uncaught:exception", (err, runnable) => {
    if (
      err.message.includes("401") ||
      err.message.includes("Unauthorized") ||
      err.message.includes("An unknown error has occurred")
    ) {
      return false;
    }
    return true;
  });

  it("Verify default profile data display", () => {
    page.verifyDefaultProfileData();
  });

  it("Verify successful profile update", () => {
    page.verifyUpdateProfile();
  });

  it("Verify empty form validation errors", () => {
    page.verifyEmptyFormValidation();
  });

  it("Verify all settings page elements", () => {
    page.verifySettingsPageElements();
  });

  it("Verify invoice download functionality", () => {
    page.verifyPaymentsHistoryTab();
    page.verifyInvoice();
  });

  it("Verify Discord connection states", () => {
    page.verifyDiscordPage();
  });
});
