class Competitions {
  getCompetitionsPage() {
    return cy.get('a[href="/competitions"]');
  }

  getCompetitionsTitle() {
    return cy.get('span a:contains("Competitions")');
  }

  getFundingPipsCompetitions() {
    return cy.get(".my-2");
  }

  getOngoingCompetitionName() {
    return cy.get(".flex h4");
  }

  getOngoingCompetitions() {
    return cy.get(".mt-1 p");
  }

  getCompetitionsTradingPlatform(text) {
    return cy.get(`span:contains(${text})`);
  }

  getShowPrizesButton() {
    return cy.get('button:contains("Show Prizes")');
  }

  getPrizesList() {
    return cy.get("#markdown ul li");
  }

  getPrizePoolTitle(text) {
    return cy.get(`.ml-3 div:contains("${text}")`);
  }

  getMoreInfoButton() {
    return cy.get('button:contains("More Info")');
  }

  getMoreInfoTitle(text) {
    return cy.get(`.ml-3 div:contains("${text}")`);
  }

  getCloseIcon() {
    return cy.get(".h-8");
  }

  getCompetitionsFilter() {
    return cy.get("#filter");
  }

  getFilteredCompetitionsList() {
    return cy.get(".mt-6");
  }

  getCompetitionsStatus() {
    return cy.get(".mt-6 p");
  }

  getChampionshipTab() {
    return cy.get('button:contains("Championships")');
  }

  getChampionshipStatus() {
    return cy.get(".my-2 p");
  }

  getHostedCompetitionsTab() {
    return cy.get('button:contains("Hosted Competitions")');
  }

  getHostedCompetitionsList() {
    return cy.get(".mt-6 .my-2");
  }

  getJoinedCompetitionsTab() {
    return cy.get('button:contains("Joined Competitions")');
  }

  getJoinedCompetitionsList() {
    return cy.get(".mt-6 .my-2");
  }

  getBackOfficeCompetitionsTab() {
    return cy.get('a:contains("Competitions")');
  }

  getNewCompetitionButton() {
    return cy.get('a:contains("New competition")');
  }

  getCompetitionTitleField() {
    return cy.get("#competition_title");
  }

  getCompetitionDescriptionField() {
    return cy.get("#competition_description");
  }

  getCompetitionPrizesField() {
    return cy.get("#competition_prizes");
  }

  getCompetitionStartsAtDate() {
    return cy.get("#competition_starts_at");
  }

  getCompetitionEndsAtDate() {
    return cy.get("#competition_ends_at");
  }

  getCompetitionMaxParticipantsField() {
    return cy.get("#competition_max_participants");
  }

  getCompetitionSubmitButton() {
    return cy.get('input[value="Submit"]');
  }

  getCompetitionCreatedSuccessMessage(text) {
    return cy.get(`p:contains(${text})`);
  }

  getCreatedCompetitionFromFE() {
    return cy.get('.my-2 h3:contains("FundingPips Competitions")');
  }

  getCreatedCompetitionFromBE() {
    return cy.get('tbody tr:contains("FundingPips Competitions")');
  }

  getCompetitionDeleteButton() {
    return cy.get('button:contains("Destroy this competition")');
  }

  getCompetitionDeleteConfirmationMessage(text) {
    return cy.get(`div:contains(${text})`);
  }

  verifyFundingPipsCompetitions() {
    this.getCompetitionsPage().eq(1).click();
    this.getCompetitionsTitle().should("be.visible");
    this.getFundingPipsCompetitions().then((text) => {
      cy.wrap(text)
        .find("h3")
        .each((element) => {
          const competitionText = Cypress.$(element).text();
          expect(competitionText).to.not.be.empty;
        });
    });
  }

  verifyOngoingCompetitions() {
    this.getCompetitionsPage().eq(1).click();
    this.getCompetitionsTitle().should("be.visible");
    this.getOngoingCompetitionName()
      .invoke("text")
      .then((text) => {
        cy.contains(text).should("be.visible");
      });
    this.getOngoingCompetitions().should("have.text", "Ongoing");
    this.getCompetitionsTradingPlatform("matchtrader").should("be.visible");
    cy.contains("p", "Starts")
      .next("h3")
      .invoke("text")
      .then((startDate) => {
        expect(startDate).to.not.be.empty;
      });

    cy.contains("p", "Ends")
      .next("h3")
      .invoke("text")
      .then((endDate) => {
        expect(endDate).to.not.be.empty;
      });

    cy.contains("p", "Ending in")
      .next("h3")
      .find("span")
      .invoke("text")
      .then((endingIn) => {
        expect(endingIn).to.not.be.empty;
      });

    // Prize for the Ongoing Competition
    this.getShowPrizesButton().click();
    this.getPrizePoolTitle("Prize pool for this competition").should(
      "be.visible"
    );
    this.getPrizesList()
      .invoke("text")
      .then((competitionRules) => {
        expect(competitionRules).to.not.be.empty;
        // Verify expected text present in the rules
        expect(competitionRules).to.include("10% Maximum Loss Limit");
        expect(competitionRules).to.include("5% Maximum Daily Loss Limit");
        expect(competitionRules).to.include("EAs are not allowed");
        expect(competitionRules).to.include(
          "Taking advantage of unrealistic fills in the demo environment is not allowed"
        );
        expect(competitionRules).to.include(
          "Maximum 5 positions open at any given time"
        );
      });

    this.getCloseIcon().click();

    this.getMoreInfoButton().eq(0).click();
    this.getMoreInfoTitle("About this Competition").should("be.visible");
  }

  verifyOngoingCompetitionsFilter() {
    this.getCompetitionsPage().eq(1).click();
    this.getCompetitionsTitle().should("be.visible");
    this.getCompetitionsFilter().select("Ongoing").wait(2000);
    this.getFilteredCompetitionsList().then(($list) => {
      if ($list.children().length === 1) {
        // No competitions available
        cy.log("No competitions available");
      } else {
        // Competitions are available, verify the selected option
        this.getCompetitionsFilter()
          .find(":selected")
          .should("have.text", "Ongoing");
        this.getCompetitionsStatus().should("contain.text", "Ongoing");
      }
    });
  }

  verifyUpcomingCompetitionsFilter() {
    this.getCompetitionsPage().eq(1).click();
    this.getCompetitionsTitle().should("be.visible");
    this.getCompetitionsFilter().select("Upcoming");
    this.getFilteredCompetitionsList().then(($list) => {
      if ($list.children().length === 1) {
        // No competitions available
        cy.log("No competitions available");
      } else {
        // Competitions are available, verify the selected option
        this.getCompetitionsFilter()
          .find(":selected")
          .should("have.text", "Upcoming");
        this.getCompetitionsStatus().should("contain.text", "Upcoming");
      }
    });
  }

  verifyEndedCompetitionsFilter() {
    this.getCompetitionsPage().eq(1).click();
    this.getCompetitionsTitle().should("be.visible");
    this.getCompetitionsFilter().select("Ended");
    this.getFilteredCompetitionsList().then(($list) => {
      if ($list.children().length === 1) {
        // No competitions available
        cy.log("No competitions available");
      } else {
        // Competitions are available, verify the selected option
        this.getCompetitionsFilter()
          .find(":selected")
          .should("have.text", "Ended");
        this.getCompetitionsStatus().should("contain.text", "Ended");
      }
    });
  }

  verifyFundingPipsCommunityChampionship() {
    this.getCompetitionsPage().eq(1).click();
    this.getCompetitionsTitle().should("be.visible");
    this.getChampionshipTab.click();
    this.getFundingPipsCompetitions().then((text) => {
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
    this.getCompetitionsFilter().select("Ongoing");
    this.getChampionshipStatus().then(($list) => {
      if ($list.children().length === 1) {
        // No competitions available
        cy.log("No competitions available");
      } else {
        // Competitions are available, verify the selected option
        this.getCompetitionsFilter()
          .find(":selected")
          .should("have.text", "Ongoing");
        this.getCompetitionsStatus().should("contain.text", "Ongoing");
      }
    });
  }

  verifyEndedChampionshipsFilter() {
    this.getCompetitionsPage().eq(1).click();
    this.getCompetitionsTitle().should("be.visible");
    this.getChampionshipTab().click();
    this.getCompetitionsFilter().select("Ended");
    this.getChampionshipStatus().then(($list) => {
      if ($list.children().length === 1) {
        // No competitions available
        cy.log("No competitions available");
      } else {
        // Competitions are available, verify the selected option
        this.getCompetitionsFilter()
          .find(":selected")
          .should("have.text", "Ended");
        this.getCompetitionsStatus().should("contain.text", "Ended");
      }
    });
  }

  verifyHostedCompetitions() {
    this.getCompetitionsPage().eq(1).click();
    this.getCompetitionsTitle().should("be.visible");
    this.getChampionshipTab().click();
    this.getHostedCompetitionsTab().click();
    this.getHostedCompetitionsList().then(($list) => {
      const hostedCompetitions = $list.find("h3");

      if (hostedCompetitions.length) {
        cy.wrap(hostedCompetitions).each(($el) => {
          cy.log(`Hosted Competition found: ${$el.text().trim()}`);
        });
      } else {
        cy.log("No hosted competitions available");
      }
    });
  }

  verifyJoinedCompetitions() {
    this.getCompetitionsPage().eq(1).click();
    this.getCompetitionsTitle().should("be.visible");
    this.getChampionshipTab().click();
    this.getJoinedCompetitionsTab().click();
    this.getJoinedCompetitionsList()
      .find("h3")
      .then(($competitions) => {
        if ($competitions.length) {
          cy.wrap($competitions).each(($el) => {
            cy.log(`joinedCompetitions found: ${$el.text().trim()}`);
          });
        } else {
          cy.log("No joinedCompetitions available");
        }
      });
  }

  verifyFundingPipsCompetitionsFromBackOffice() {
    cy.visit(Cypress.env("adminUrl"));
    this.getBackOfficeCompetitionsTab().click();
    this.getNewCompetitionButton().click();
    this.getCompetitionTitleField().type("FundingPips Competitions");
    this.getCompetitionDescriptionField().type("FundingPips Competitions");
    this.getCompetitionPrizesField().type("10000");
    cy.getDate(-2).then((date) => {
      const formattedStartDate = date.split("T")[0] + "T08:00";
      this.getCompetitionStartsAtDate().type(formattedStartDate);
    });

    cy.getDate(+7).then((date) => {
      const formattedStartDate = date.split("T")[0] + "T08:00";
      this.getCompetitionEndsAtDate().type(formattedStartDate);
    });
    this.getCompetitionMaxParticipantsField().type("10");
    this.getCompetitionSubmitButton().click();
    this.getCompetitionCreatedSuccessMessage(
      "Competition was successfully created."
    ).should("be.visible");

    // Verify the created Competition from the frontend
    cy.visit("/");
    this.getCompetitionsPage().eq(1).click();
    this.getCompetitionsTitle().should("be.visible");
    this.getCreatedCompetitionFromFE().should("be.visible");
  }

  deleteCompetitionsFromBackOffice() {
    cy.visit(Cypress.env("adminUrl"));
    this.getBackOfficeCompetitionsTab().click();
    this.getCreatedCompetitionFromBE().find('a:contains("Show")').click();
    this.getCompetitionDeleteButton().click();
    cy.on("window:confirm", (text) => {
      //verify text on pop-up
      expect(text).to.equal(
        "Are you sure you want to delete this competition?"
      );
    });
    this.getCompetitionDeleteConfirmationMessage(
      "Competition was successfully destroyed."
    ).should("be.visible");

    // Verify the deleted Competition from the frontend
    cy.visit("/");
    this.getCompetitionsPage().eq(1).click();
    this.getCompetitionsTitle().should("be.visible");
    this.getCreatedCompetitionFromFE().should("not.exist");
  }
}
export default Competitions;
