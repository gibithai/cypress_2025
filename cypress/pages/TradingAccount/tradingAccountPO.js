class TradingAccount {
  getHomePage() {
    return cy.get('span:contains("Home")');
  }

  getNewChallengeButton() {
    return cy.get('.mt-4 .flex:contains("+ New Challenge")');
  }

  getAccountSize() {
    return cy.get('.mt-2 span:contains("$10,000")');
  }

  getContinueToPaymentButton() {
    return cy.get('button:contains("Continue to Payment")');
  }

  getAccountType() {
    return cy.get("span:contains(One Step)");
  }

  getTradingPlatform() {
    return cy.get("#platform-matchtrader");
  }

  getPaymentCardButton(card) {
    return cy.get(`span:contains(${card})`);
  }

  getCardNumber() {
    return cy.get("#cardNumber");
  }

  getCardExpiryDate() {
    return cy.get("#expiryDate");
  }

  getCardSecurityCode() {
    return cy.get("#cardSecurityCode");
  }

  getCardHolderName() {
    return cy.get("#cardholderName");
  }

  getPayNowButton() {
    return cy.get('button:contains("Pay now")');
  }

  getSubmitButton() {
    return cy.get("#submit-btn");
  }

  getPaymentSuccessMessage(successMessage) {
    return cy.get(`h4:contains(${successMessage})`);
  }

  getReturnToShopButton() {
    return cy.get('button:contains("Return to shop after payment")');
  }

  getPaymentSuccessAlert() {
    return cy.get('h1:contains("🎉 Payment Successful!")');
  }

  getBackToDashboardButton() {
    return cy.get('button:contains("Go to Dashboard")');
  }

  getAccountTypeFilter() {
    return cy.get('.mb-3 [type="button"]');
  }

  getAccountPhaseFilter() {
    return cy.get('[role="combobox"]');
  }

  getAccountTypeFilterOptions(option) {
    return cy.get(`span:contains(${option})`);
  }

  getClearFiltersButton() {
    return cy.get('button:contains("Clear Filters")');
  }

  getDashboardButton() {
    return cy.get('a:contains("Dashboard")');
  }

  getAccountNumberFromDashBoard() {
    return cy.get('h2:contains("FP - 11782")');
  }

  getAccountStatus() {
    return cy.get('p:contains("Passed")');
  }

  getAllAccounts() {
    return cy.get(".col-span-2 .mb-6");
  }

  getAccountDetailsList() {
    return cy.get(".mt-4 ul li");
  }

  getAccountStatsTitles(titles) {
    return cy.get(`h3:contains('${titles}')`);
  }

  getCertificateButton() {
    return cy.get('button:contains("Certificate")');
  }

  getDownloadPDFButton() {
    return cy.get('a:contains("Download PDF")');
  }

  getDownloadPNGButton() {
    return cy.get('a:contains("Download PNG")');
  }

  getCertificateSuccessMessage(successMessage) {
    return cy.get(`span:contains(${successMessage})`);
  }

  getTradingRulesButton() {
    return cy.get('button:contains("Trading Rules")');
  }

  getCreateAccountButtonFromCertificate() {
    return cy.get('button:contains("Create Account")');
  }

  getSetupYourChallengeTitle() {
    return cy.get('h3:contains("Setup Your Challenge")');
  }

  getCopyButton() {
    return cy.get('button:contains("Copy")');
  }

  getCredentialsButton() {
    return cy.get('button:contains("Credentials")');
  }

  getAccountCredentialsTitle(text) {
    return cy.get(`[role="alert"] div:contains(${text})`);
  }

  getAccountNumber() {
    return cy.get('[role="alert"] .ml-3 div');
  }

  getTradingPlatformButton(platform) {
    return cy.get(`button:contains(${platform})`);
  }

  getAccountCredentialsInfo(text) {
    return cy.get(`[role="alert"] .px-4:contains(${text})`);
  }

  getSignInButtonFromTradingPlatform() {
    return cy.get('button:contains("Sign In")');
  }

  addNewChallenge() {
    this.getNewChallengeButton().click({ force: true });
    this.getAccountType().click();
    this.getTradingPlatform().click({ force: true });
    this.getAccountSize().click();
    this.getContinueToPaymentButton().click();
    cy.intercept("POST", "/api/challenges").as("apiCall");
    cy.wait("@apiCall").then((interception) => {
      const responseBody = interception.response.body;
      const sandBox_url = responseBody.checkout_url;

      // Assertions for the Status Code of the API and the Sandbox URL
      expect(interception.response.statusCode).to.equal(200);
      expect(responseBody.checkout_url).to.include("https://app-sandbox.paymaxis.com");
      cy.visit(sandBox_url);
    });

    // Credit Card Payment Details
    this.getPaymentCardButton("Credit Card").click();
    this.getCardNumber().type("5519283812030000");
    this.getCardExpiryDate().type("12/26");
    this.getCardSecurityCode().type("123");
    this.getCardHolderName().type("QA User");
    this.getPayNowButton().click();
    this.getSubmitButton().should("be.visible");
    this.getSubmitButton().click();
    this.getPaymentSuccessMessage("Completed Successfully").should("be.visible");
    this.getReturnToShopButton().click();
    cy.get("body").click(0, 0);
    this.getPaymentSuccessAlert().should("be.visible");
    this.getBackToDashboardButton().click();
  }

  accountTypeFilters() {
    this.getHomePage().should("be.visible");
    this.getAccountTypeFilter().click();
    this.getAccountTypeFilterOptions("1 Step").click();

    cy.get(".col-span-2")
      .eq(0)
      .then((accounts) => {
        const accountType = accounts.find('.gap-2 h4:contains("1 Step")');

        if (accountType.length > 0) {
          cy.wrap(accountType).each(($row) => {
            cy.wrap($row).should("be.visible");
          });
        } else {
          // No data message
          cy.get('.sticky div:contains("Please select a valid account")').should("be.visible");
        }
      });
  }

  accountStatusFilters() {
    this.getHomePage().should("be.visible");
    this.getAccountPhaseFilter().eq(1).click();
    this.getAccountTypeFilterOptions("Not Passed").click();

    cy.get(".col-span-2")
      .eq(0)
      .then((accounts) => {
        if (accounts.find(".gap-2 h4").length > 0) {
          cy.get("p:contains(Not Passed)").each(($row) => {
            cy.wrap($row).should("be.visible");
          });
        } else {
          // No data message
          cy.get('.sticky div:contains("Please select a valid account")').should("be.visible");
        }
      });
  }

  accountPhaseFilters() {
    this.getHomePage().should("be.visible");
    this.getAccountPhaseFilter().eq(2).click();
    this.getAccountTypeFilterOptions("Student").click();

    cy.get(".col-span-2")
      .eq(0)
      .then((accounts) => {
        if (accounts.find(".gap-2 h4").length > 0) {
          cy.get(".gap-2 h4:contains(student)").each(($row) => {
            cy.wrap($row).should("be.visible");
          });
        } else {
          // No data message
          cy.get('.sticky div:contains("Please select a valid account")').should("be.visible");
        }
      });
  }

  combineAllFilters() {
    this.getHomePage().should("be.visible");
    this.getAccountTypeFilter().click();
    this.getAccountTypeFilterOptions("Competition Student").click();

    this.getAccountPhaseFilter().eq(1).click();
    this.getAccountTypeFilterOptions("Not Passed").click();

    this.getAccountPhaseFilter().eq(2).click();
    this.getAccountTypeFilterOptions("Master").click();

    cy.get(".col-span-2")
      .eq(0)
      .then((accounts) => {
        const accountType = accounts.find('.gap-2 h4:contains("1 Step")');
        const accountStatus = accounts.find("p:contains(Not Passed)");
        const accountPhase = accounts.find(".gap-2 h4:contains(student)");

        if (accountType.length > 0 && accountStatus.length > 0 && accountPhase.length > 0) {
          cy.wrap(accountType).each(($row) => {
            cy.wrap($row).should("be.visible");
          });

          cy.wrap(accountStatus).each(($row) => {
            cy.wrap($row).should("be.visible");
          });

          cy.wrap(accountPhase).each(($row) => {
            cy.wrap($row).should("be.visible");
          });
        } else {
          // No data message
          cy.get('.sticky div:contains("Please select a valid account")').should("be.visible");
        }
      });

    // Clear all the Filters And verify all the Accounts are visible

    this.getClearFiltersButton().click();
    this.getAllAccounts().each(($row) => {
      cy.wrap($row).should("be.visible");
    });
  }

  verifyAccountDashboardInfo() {
    this.getHomePage().should("be.visible");
    this.getAccountPhaseFilter().eq(1).click();
    this.getAccountTypeFilterOptions("Passed").eq(1).click();
    this.getDashboardButton().first().click();
    this.getAccountNumberFromDashBoard().should("be.visible");
    this.getAccountStatus().should("be.visible");

    // Verify the Account Details

    this.getAccountDetailsList().each(($row) => {
      cy.wrap($row)
        .find("p")
        .invoke("text")
        .then((text) => {
          expect(text.trim()).to.not.be.empty;
        });
    });

    // Verify the Account stats titles

    this.getAccountStatsTitles("Daily Summary").should("be.visible");
    this.getAccountStatsTitles("Account analysis").should("be.visible");
    this.getAccountStatsTitles("Open Positions").should("be.visible");
    this.getAccountStatsTitles("Trading History").should("be.visible");
  }

  downloadCertificatePDF() {
    const downloadFolder = Cypress.config("downloadsFolder");
    this.getHomePage().should("be.visible");
    this.getAccountPhaseFilter().eq(1).click();
    this.getAccountTypeFilterOptions("Passed").eq(1).click();
    this.getDashboardButton().click();

    cy.task("deleteAllFile", downloadFolder);
    this.getCertificateButton().click();
    this.getCertificateSuccessMessage("The authenticity of this certificate is successfully verified.").should(
      "be.visible"
    );

    this.getDownloadPDFButton().click();
    this.verifyDownload(10);
    cy.task("extractTextFromPDFCertificate", "cypress/downloads/certificate.pdf").then((extractedText) => {
      const certificateText = extractedText.match(/THIS CERTIFICATE IS PROUDLY PRESENTED TO\s*\n*\s*MUHAMMAD USMAN/);

      if (certificateText) {
        const extractedCertificateText = certificateText[0].trim();
        cy.wrap(extractedCertificateText).should("contain", extractedCertificateText);
      } else {
        cy.log("Required text not found.");
        cy.wrap(extractedCertificateText).should("exist");
      }
    });

    this.getTradingRulesButton().should("be.visible");

    this.getCopyButton().click();
    cy.window()
      .then((win) => {
        return win.navigator.clipboard.readText();
      })
      .then((copiedLink) => {
        cy.log("Copied Link:", copiedLink);
        cy.visit(copiedLink);
      });

    this.getCreateAccountButtonFromCertificate().click();
    this.getSetupYourChallengeTitle().should("be.visible");
  }

  downloadCertificatePNG() {
    const downloadFolder = Cypress.config("downloadsFolder");
    this.getHomePage().should("be.visible");
    this.getAccountPhaseFilter().eq(1).click();
    this.getAccountTypeFilterOptions("Passed").eq(1).click();
    this.getDashboardButton().click();

    cy.task("deleteAllFile", downloadFolder);
    this.getCertificateButton().click();
    this.getCertificateSuccessMessage("The authenticity of this certificate is successfully verified.").should(
      "be.visible"
    );

    this.getDownloadPNGButton().click();
    this.verifyDownload(10);

    cy.task("extractTextFromPNGCertificate", "cypress/downloads/certificate.png").then((extractedText) => {
      const certificateText = extractedText.match(/THIS CERTIFICATE IS PROUDLY PRESENTED TO\s*\n*\s*MUHAMMAD USMAN/);

      if (certificateText) {
        const extractedCertificateText = certificateText[0].trim();
        cy.wrap(extractedCertificateText).should("contain", extractedCertificateText);
      } else {
        cy.log("Required text not found.");
        cy.wrap(extractedCertificateText).should("exist");
      }
    });
  }

  verifyAccountCredentialsFromDashboard() {
    this.getHomePage().should("be.visible");
    this.getAccountPhaseFilter().eq(1).click();
    this.getAccountTypeFilterOptions("Passed").eq(1).click();
    this.getDashboardButton().click();
    this.getCredentialsButton().should("be.visible");
    this.getCredentialsButton().click();
    this.getAccountCredentialsTitle("Account Credentials").should("be.visible");
    this.getAccountNumber()
      .eq(0)
      .invoke("text")
      .then((text) => {
        const extractedAccountNumber = text.trim();
        expect(extractedAccountNumber).to.not.be.empty;
      });

    this.getAccountCredentialsInfo("Account Username").should("contain", "muhammad+affiliatesystem@fundingpips.com");
    this.getAccountCredentialsInfo("Account").should("contain", "11782");
    this.getAccountCredentialsInfo("Password").should("contain", "328b13e4ed");
    this.getAccountCredentialsInfo("Server").should("contain", "FundingPips");
    this.getAccountCredentialsInfo("Platform").should("contain", "MatchTrader");
  }

  verifyAccountCredentialsFromAccount() {
    this.getHomePage().should("be.visible");
    this.getAccountPhaseFilter().eq(1).click();
    this.getAccountTypeFilterOptions("Passed").eq(1).click();
    this.getCredentialsButton().should("be.visible");
    this.getCredentialsButton().click();
    this.getAccountCredentialsTitle("Account Credentials").should("be.visible");
    this.getAccountNumber("#11782").should("be.visible");

    this.getAccountCredentialsInfo("Account Username").should("contain", "muhammad+affiliatesystem@fundingpips.com");
    this.getAccountCredentialsInfo("Account").should("contain", "11782");
    this.getAccountCredentialsInfo("Password").should("contain", "328b13e4ed");
    this.getAccountCredentialsInfo("Server").should("contain", "FundingPips");
    this.getAccountCredentialsInfo("Platform").should("contain", "MatchTrader");

    cy.window().then((win) => {
      cy.stub(win, "open").callsFake((url) => {
        // Save the URL to be used later
        Cypress.env("tradingPlatformUrl", url);
      });
    });

    this.getTradingPlatformButton("Open MatchTrader").click();

    cy.then(() => {
      const tradingPlatformUrl = Cypress.env("tradingPlatformUrl");
      cy.visit(tradingPlatformUrl);
    });

    this.getSignInButtonFromTradingPlatform().should("be.visible");
  }

  verifyDownload(tries) {
    if (tries <= 0) {
      throw new Error("Failed to verify the certificates after multiple attempts.");
    }

    cy.task("downloadedFile", Cypress.config("downloadsFolder")).then((files) => {
      const hasPDF = files.includes("certificate.pdf");
      const hasPNG = files.includes("certificate.png");

      if (hasPDF || hasPNG) {
        return;
      } else {
        cy.wait(3000).then(() => {
          this.verifyDownload(tries - 1);
        });
      }
    });
  }
}
export default TradingAccount;
