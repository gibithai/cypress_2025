import Affiliate from "../../pages/Affiliate/affiliatePO";

const affiliate = new Affiliate();
const firstUser = Cypress.env("userCredentials");

describe("Test Scenarios for Affiliate Page", () => {
  beforeEach(() => {
    cy.Login(firstUser);
    cy.visit("/affiliate");
  });

  it("Check Affiliate Page for Displaying elements", () => {
    affiliate.verifyAffiliatePageElements();
  });

  it("Share Link with other Users", () => {
    affiliate.verifyShareReferralLink();
  });

  it("Opens rewards link", () => {
    affiliate.verifyLinkRewards();
  });

  it("Checking Visit Here Button", () => {
    affiliate.verifyVisitHere();
  });

  it("Chat Functionality checking", () => {
    affiliate.verifyChat();
  });
});
