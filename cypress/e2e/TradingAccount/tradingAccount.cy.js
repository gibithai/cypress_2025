import TradingAccount from "../../pages/TradingAccount/tradingAccountPO";

const tradingAccount = new TradingAccount();
const firstUser = Cypress.env("userCredentials");

describe("Test Scenarios for the Home page FE", () => {
  beforeEach(() => {
    cy.Login(firstUser);
    cy.visit("/");
  });

  it("Adding a new Trading Account", () => {
    tradingAccount.addNewChallenge();
  });

  it("Verify the Account type filter", () => {
    tradingAccount.accountTypeFilters();
  });

  it("Verify the Status filter", () => {
    tradingAccount.accountStatusFilters();
  });

  it("Verify the Phase filter", () => {
    tradingAccount.accountPhaseFilters();
  });

  it("Verify All the filters at the same time", () => {
    tradingAccount.combineAllFilters();
  });

  it("Verify the Dashboard info of a specific Account ", () => {
    tradingAccount.verifyAccountDashboardInfo();
  });

  it("Verify that user able to download the PDF certificate", () => {
    tradingAccount.downloadCertificatePDF();
  });

  it("Verify the Account credentials from Dashboard", () => {
    tradingAccount.verifyAccountCredentialsFromDashboard();
  });

  it("Verify that user able to download the PNG certificate", () => {
    tradingAccount.downloadCertificatePNG();
  });

  it("Verify the Account credentials from Account", () => {
    tradingAccount.verifyAccountCredentialsFromAccount();
  });
});
