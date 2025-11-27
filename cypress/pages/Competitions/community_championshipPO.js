class CommunityChampionships {
  getCompetitionsPage() {
    return cy.get('a[href="/competitions"]');
  }

  getCompetitionsTitle() {
    return cy.get('span a:contains("Competitions")');
  }

  getChampionshipTab() {
    return cy.get('button:contains("Championships")');
  }

  getFundingPipsCommunities() {
    return cy.get(".my-2");
  }

  getCommunityFilter() {
    return cy.get("#filter");
  }

  getChampionshipStatus() {
    return cy.get(".mt-6");
  }

  getLeaderboardButton() {
    return cy.get('.my-2 a:contains("Leaderboard")');
  }

  getHostButton() {
    return cy.get('button:contains("Host")');
  }

  getCommunityName() {
    return cy.get("#community_name");
  }

  getDiscardButton() {
    return cy.get('button:contains("Discard")');
  }

  verifyFundingPipsCommunityChampionship() {
    this.getCompetitionsPage().eq(1).click();
    this.getCompetitionsTitle().should("be.visible");
    this.getChampionshipTab().click();
    this.getFundingPipsCommunities().then((text) => {
      cy.wrap(text)
        .find("h3")
        .each((element) => {
          const competitionText = Cypress.$(element).text();
          expect(competitionText).to.not.be.empty;
        });
    });
  }

  verifyOngoingChampionshipsFilter() {
    this.getCompetitionsPage().eq(1).click();
    this.getCompetitionsTitle().should("be.visible");
    this.getChampionshipTab().click();
    this.getCommunityFilter().select("Ongoing");
    this.getChampionshipStatus().then(($list) => {
      if ($list.children().length === 1) {
        // No competitions available
        cy.log("No competitions available");
      } else {
        // Competitions are available, verify the selected option
        this.getCommunityFilter()
          .find(":selected")
          .should("have.text", "Ongoing");
        this.getChampionshipStatus().should("contain.text", "Ongoing");
      }
    });
  }

  verifyEndedChampionshipsFilter() {
    this.getCompetitionsPage().eq(1).click();
    this.getCompetitionsTitle().should("be.visible");
    this.getChampionshipTab().click();
    this.getCommunityFilter().select("Ended");
    this.getChampionshipStatus().then(($list) => {
      if ($list.children().length === 1) {
        // No competitions available
        cy.log("No competitions available");
      } else {
        // Competitions are available, verify the selected option
        this.getCommunityFilter()
          .find(":selected")
          .should("have.text", "Ended");
        this.getChampionshipStatus().should("contain.text", "Ended");
      }
    });
  }

  hostCommunityChampionship() {
    this.getCompetitionsPage().eq(1).click();
    this.getCompetitionsTitle().should("be.visible");
    this.getChampionshipTab().click();
    this.getLeaderboardButton().eq(0).click();

    // Check if the Host button is enabled before clicking
    this.getHostButton().then(($btn) => {
      if ($btn.is(":enabled")) {
        cy.wrap($btn).click();
        this.getCommunityName().type("QA Community-Championship");
        this.getDiscardButton().click();
      } else {
        expect($btn).to.be.disabled;
        cy.log("Host button is disabled.");
      }
    });
  }
}
export default CommunityChampionships;
