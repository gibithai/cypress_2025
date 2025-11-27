import Competitions from "../../pages/Competitions/competitionsPO";
const competitions = new Competitions();

const firstUser = Cypress.env("userCredentials");

describe("Test Scenarios for the Competitions page", () => {
  beforeEach(() => {
    cy.Login(firstUser);
    cy.visit("/");
  });

  it("Verify the Added Competitions", () => {
    competitions.verifyFundingPipsCompetitions();
  });

  it('Verify the "Ongoing Competitions" section', () => {
    competitions.verifyOngoingCompetitions();
  });

  it("Verify the Ongoing Competitions filter", () => {
    competitions.verifyOngoingCompetitionsFilter();
  });

  it("Verify the Upcoming Competitions filter", () => {
    competitions.verifyUpcomingCompetitionsFilter();
  });

  it("Verify the Ended Competitions filter", () => {
    competitions.verifyEndedCompetitionsFilter();
  });

  it("Verify the Hosted Competitions", () => {
    competitions.verifyHostedCompetitions();
  });

  it("Verify the Joined Competitions", () => {
    competitions.verifyJoinedCompetitions();
  });

  it("Added Competitions from BackOffice and verify them to the Frontend", () => {
    competitions.verifyFundingPipsCompetitionsFromBackOffice();
  });

  it("Delete the Competitions from the BackOffice", () => {
    competitions.deleteCompetitionsFromBackOffice();
  });
});
