import Rewards from "../../pages/Rewards/rewardsPo";
const page = new Rewards();

const firstUser = Cypress.env("userCredentials");
describe("Test Scenarios for the Rewards page ", () => {
  beforeEach(() => {
    cy.Login(firstUser);
    cy.visit("/");
  });

  it("Verify the Rewards records", () => {
    page.verifyRewards();
  });

  it("Request a Reward", () => {
    page.requestRewards();
  });

  it("Download and verify the Rewards text from PNG", () => {
    page.verifyRewardCertificatesPNG();
  });

  it("Download and verify the Rewards text from PDF", () => {
    page.verifyRewardCertificatesPDF();
  });

  it("Request a Affiliate reward", () => {
    page.requestAffiliateReward();
  });
});
