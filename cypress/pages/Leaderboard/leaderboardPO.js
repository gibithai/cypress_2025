class Leaderboard {
  getLeaderboardPage() {
    return cy.get('a[href="/leaderboard"]');
  }

  getLeaderboardTitle() {
    return cy.get('a:contains("Leaderboard")');
  }

  getWinnersList() {
    return cy.get(".mt-4 .rounded-2xl");
  }

  getAccountSizeFilter(size) {
    return cy.get(`.p-3:contains(${size})`).click();
  }

  getUsersList() {
    return cy.get(".grid-cols-5");
  }

  verifyLeaderboardData() {
    this.getLeaderboardPage().eq(1).click();
    this.getLeaderboardTitle().should("be.visible");

    // Verify the Person Name and the Reward% (Highest Reward) from the leaderboard page.
    this.getWinnersList()
      .eq(0)
      .then(($highestReward) => {
        const rewardName = $highestReward.find("h2").text().trim();
        const rewardAmountText = $highestReward.find("span").text().trim();

        expect(rewardName).to.not.be.empty;
        expect(rewardAmountText).to.not.be.empty;
      });

    // Verify the Person Name and the Ratio (Best Win Ratio) from the leaderboard page.
    this.getWinnersList()
      .eq(1)
      .then(($bestWinRatio) => {
        const rewardName = $bestWinRatio.find("h2").text().trim();
        const ratio = $bestWinRatio.find("span").text().trim();

        expect(rewardName).to.not.be.empty;
        expect(ratio).to.not.be.empty;
      });

    // Verify the Person Name and the Duration (Fastest Evaluation) from the leaderboard page.
    this.getWinnersList()
      .eq(2)
      .then(($fastestEvaluation) => {
        const rewardName = $fastestEvaluation.find("h2").text().trim();
        const duration = $fastestEvaluation.find("span").text().trim();

        expect(rewardName).to.not.be.empty;
        expect(duration).to.not.be.empty;
      });
  }

  verifyAccountSizeFilter() {
    this.getLeaderboardPage().eq(1).click();
    this.getLeaderboardTitle().should("be.visible");
    cy.intercept("GET", "**/highest_profit_accounts?account_size=5000").as("getAccountSize");
    this.getAccountSizeFilter("$5,000");
    cy.wait("@getAccountSize")
      .then((interception) => {
        expect(interception.response.statusCode).to.eq(200);
      })
      .wait(1000); //allowing time for FE to render the data
    this.getUsersList().each(($row, index) => {
      if (index === 0) return;
      cy.wrap($row)
        .find("div:nth-child(2)")
        .eq(0)
        .should("be.visible")
        .invoke("text")
        .then((accountSize) => {
          expect(accountSize).to.contain("$5,000");
        });
    });
  }

  verifyUsersWithProfit() {
    cy.intercept("GET", "**/leaderboard").as("loadLeaderboard");
    this.getLeaderboardPage().eq(1).click({ timeout: 3000 });
    this.getLeaderboardTitle().should("be.visible");
    cy.wait("@loadLeaderboard", { timeout: 3000 })
      .then((interception) => {
        expect(interception.response.statusCode).to.eq(200);
      })
      .wait(1000); //allowing time for FE to render the data

    this.getUsersList().each(($row, index) => {
      if (index === 0) return;

      cy.wrap($row)
        .find("div:nth-child(3)")
        .then((usersInProfit) => {
          const users = usersInProfit.eq(0).text().trim();
          const gainedProfit = usersInProfit.eq(1).text().trim();

          expect(users).to.not.be.empty;
          expect(gainedProfit).to.not.be.empty;
        });
    });
  }
}
export default Leaderboard;
