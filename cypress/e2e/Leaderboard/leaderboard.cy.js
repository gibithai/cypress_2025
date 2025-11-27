import leaderboard from "../../pages/Leaderboard/leaderboardPO";
const page = new leaderboard();
const firstUser = Cypress.env("userCredentials");
describe("Test Scenarios for the Leaderboard page ", () => {
  beforeEach(() => {
    cy.Login(firstUser);
    cy.visit("/");
  });

  it("verify the leaderboard records", () => {
    page.verifyLeaderboardData();
  });

  it("verify the account size filter", () => {
    page.verifyAccountSizeFilter();
  });

  it("verify the users along with their profit gains", () => {
    page.verifyUsersWithProfit();
  });
});
