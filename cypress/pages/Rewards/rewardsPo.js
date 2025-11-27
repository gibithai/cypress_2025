class Rewards {
  getRewardsPage() {
    return cy.get('a[href="/payouts"]');
  }

  getRewardsTitle() {
    return cy.get('span a:contains("Rewards")');
  }

  getRewardsWelcomeMessage(text) {
    return cy.get(`.mt-5 div:contains(${text})`);
  }

  getRequestRewardButton() {
    return cy.get('button:contains("Request Reward")');
  }

  getRequestRewardTitle() {
    return cy.get('.mt-4:contains("Request a new reward")');
  }

  getCertificateSuccessMessage(successMessage) {
    return cy.get(`span:contains(${successMessage})`);
  }

  getDownloadPNGButton() {
    return cy.get('a:contains("Download PNG")');
  }

  getDownloadPDFButton() {
    return cy.get('a:contains("Download PDF")');
  }

  getAffiliateRewardButton() {
    return cy.get('button:contains("Affiliate")');
  }

  getPaymentMethodOption() {
    return cy.get("#payment_method");
  }

  getTRC20WalletAddress() {
    return cy.get('[name="crypto_details.trc20"]');
  }

  getRewardEligibleMessage() {
    return cy.get('.col-span-2 div:contains("You are not eligible for an affiliate reward yet")');
  }

  getSubmitRequestButton() {
    return cy.get('button:contains("Submit Request")');
  }

  verifyRewards() {
    this.getRewardsPage().eq(1).click();
    this.getRewardsTitle().should("be.visible");
    this.getRewardsWelcomeMessage("Welcome to the reward section. ").should("be.visible");

    cy.get("tbody tr").then(($rows) => {
      const noRewardsMessage = $rows.first().find("th, td").text().trim();

      if (noRewardsMessage === "No Rewards Yet") {
        expect(noRewardsMessage).to.equal("No Rewards Yet");
      } else {
        cy.wrap($rows).each(($row) => {
          cy.wrap($row)
            .find("td")
            .then(($rewards) => {
              const referenceId = $rewards.eq(0).text().trim();
              const rewardType = $rewards.eq(1).text().trim();
              const paymentMethod = $rewards.eq(3).text().trim();
              const amount = $rewards.eq(5).text().trim();

              expect(referenceId, "Reference ID").to.not.be.empty;
              expect(rewardType, "Reward Type").to.not.be.empty;
              expect(paymentMethod, "Payment Method").to.not.be.empty;
              expect(amount, "Amount").to.not.be.empty;
            });
        });
      }
    });
  }

  requestRewards() {
    this.getRewardsPage().eq(1).click();
    this.getRewardsTitle().should("be.visible");
    this.getRewardsWelcomeMessage("Welcome to the reward section. ").should("be.visible");
    this.getRequestRewardButton().click();
    this.getRequestRewardTitle().should("be.visible");
  }

  verifyRewardCertificatesPNG() {
    const downloadFolder = Cypress.config("downloadsFolder");
    cy.task("deleteAllFile", downloadFolder);
    this.getRewardsPage().eq(1).click();
    this.getRewardsTitle().should("be.visible");
    this.getRewardsWelcomeMessage("Welcome to the reward section. ").should("be.visible");

    cy.get("body").then(($body) => {
      if ($body.find('button:contains("Click Here")').length > 0) {
        cy.window().then((win) => {
          cy.stub(win, "open").callsFake((url) => {
            win.location.href = url;
          });
        });

        cy.contains("button", "Click Here").click();

        this.getCertificateSuccessMessage("The authenticity of this certificate is successfully verified.").should(
          "be.visible"
        );

        this.getDownloadPNGButton().click();

        this.verifyDownload(10);

        cy.task("extractTextFromPNGCertificate", "cypress/downloads/certificate.png").then((extractedText) => {
          const certificateText = extractedText.match(
            /BRONZE CERTIFICATE[\s\S]*PROUDLY PRESENTED TO[\s\S]*MUHAMMAD USMAN/
          );

          expect(certificateText).to.exist;
        });
      } else {
        cy.log("There are no certificates for users who have rewards of less than $1,000.");
      }
    });
  }

  verifyRewardCertificatesPDF() {
    const downloadFolder = Cypress.config("downloadsFolder");
    cy.task("deleteAllFile", downloadFolder);
    this.getRewardsPage().eq(1).click();
    this.getRewardsTitle().should("be.visible");
    this.getRewardsWelcomeMessage("Welcome to the reward section. ").should("be.visible");

    cy.get("body").then(($body) => {
      if ($body.find('button:contains("Click Here")').length > 0) {
        cy.window().then((win) => {
          cy.stub(win, "open").callsFake((url) => {
            win.location.href = url;
          });
        });

        cy.contains("button", "Click Here").click();

        this.getCertificateSuccessMessage("The authenticity of this certificate is successfully verified.").should(
          "be.visible"
        );

        this.getDownloadPDFButton().click();

        this.verifyDownload(10);

        cy.task("extractTextFromPDFCertificate", "cypress/downloads/certificate.pdf").then((extractedText) => {
          const certificateText = extractedText.match(
            /BRONZE CERTIFICATE[\s\S]*PROUDLY PRESENTED TO[\s\S]*MUHAMMAD USMAN/
          );

          expect(certificateText).to.exist;
        });
      } else {
        cy.log("There are no certificates for users who have rewards of less than $1,000.");
      }
    });
  }

  requestAffiliateReward() {
    this.getRewardsPage().eq(1).click();
    this.getRewardsTitle().should("be.visible");
    this.getRewardsWelcomeMessage("Welcome to the reward section. ").should("be.visible");
    this.getRequestRewardButton().click();
    this.getRequestRewardTitle().should("be.visible");
    this.getAffiliateRewardButton().click();
    this.getPaymentMethodOption().select("Crypto");
    this.getTRC20WalletAddress().type("TRhhZT7Crg1Vy9w8Xy1xUQzd665y7cWxvy");
    this.getRewardEligibleMessage().should("be.visible");
    this.getSubmitRequestButton().should("be.disabled");
  }

  verifyDownload(tries) {
    if (tries <= 0) {
      throw new Error("Failed to verify the certificate after multiple attempts.");
    }

    cy.task("downloadedFile", Cypress.config("downloadsFolder")).then((files) => {
      if (files.length > 0 && files.some((file) => file === "certificate.png")) {
        return;
      } else {
        cy.wait(3000);
        this.verifyDownload(tries - 1);
      }
    });
  }
}
export default Rewards;
