import CommunityChampionships from "../../pages/Competitions/community_championshipPO";
const community = new CommunityChampionships();

const firstUser = Cypress.env("userCredentials");

describe("Test Scenarios for the Competitions page", () => {
  beforeEach(() => {
    cy.Login(firstUser);
    cy.visit("/");
  });

  it("Verify the Added Community Championship", () => {
    community.verifyFundingPipsCommunityChampionship();
  });

  it("Verify the Ongoing Championships filter", () => {
    community.verifyOngoingChampionshipsFilter();
  });

  it("Verify the Ended Championships filter", () => {
    community.verifyEndedChampionshipsFilter();
  });

  it("Host the Community Championship", () => {
    community.hostCommunityChampionship();
  });
});
