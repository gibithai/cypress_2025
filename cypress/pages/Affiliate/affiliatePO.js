class Affiliate {
  getAffiliatePage() {
    return cy.get('span:contains("Affiliate")');
  }

  getNewChallenge() {
    return cy.get('span:contains("New Challenge")');
  }

  getYourReferralCode() {
    return cy.get(".text-3xl.font-bold");
  }

  getAccountSize() {
    return cy.get(".px-6.py-3");
  }

  getVisitHereButton() {
    return cy.get(".mr-2.flex.items-center.rounded-xl.bg-blue-500");
  }

  getReferralLink() {
    return cy.get(".text-md");
  }

  getCopiedReferralLink() {
    return cy.get("#clip0");
  }

  getReferralCode() {
    return cy.get(":nth-child(2) > .text-md > div");
  }
  getRewardsButton() {
    return cy.get(".text-blue-500.underline");
  }

  getChatFunctionality() {
    return cy.get("#launcher");
  }

  verifyAffiliatePageElements() {
    this.getAffiliatePage()
        .should('exist')
        .and('have.text', 'Affiliate');
  

    this.getNewChallenge()
        .should("be.visible")
        .and("not.be.disabled") 
        .and("have.css", "cursor", "pointer") 

    this.getYourReferralCode()
      .invoke("text")
      .then((text) => {
        cy.log("Actual text:", text);
      });

    this.getAccountSize()
      .should("exist")
      .and("be.visible")
      .eq(4)
      .invoke("text")
      .then((text) => {
      });
    this.getAccountSize().each(($el, index) => {
      if (index < 10) {
      }
    });
  }

  verifyShareReferralLink() {

    this.getReferralLink()
      .should("exist")
      .invoke("text")
      .should("include", "https://qa.fundingpips.dev/register?ref=");

    this.getCopiedReferralLink().click({ force: true });
  }

  verifyLinkRewards() {
    this.getRewardsButton()
    .should('exist')
    .and('be.visible')
    .click();
    cy.go("back");
  }

  verifyVisitHere() {
    cy.on("uncaught:exception", (err) => {
      if (err.message.includes("Minified React error #329")) {
        return false; // Ignore the error and continue
      }
    });

    this.getVisitHereButton()
    .should("exist")
    .and("be.visible")
    .click();
    
    cy.origin("https://fundingpips.com", () => {
      cy.url().should("include", "fundingpips.com");
    });
    cy.go("back");
    cy.url().should("include", "qa.fundingpips.dev");
  }

  verifyChat() {
    this.getChatFunctionality().should("exist");
    cy.get("#launcher").then(($iframe) => {
    const iframeBody = $iframe.contents().find("body");
        
        // 3. Opening Chat
        cy.wrap(iframeBody)
            .find('.StyledButton-sc-qe3ace-0')
            .should("be.visible")
            .click();
        cy.wait(1500)
        // Checking of Opning Chat
        cy.wrap(iframeBody)
        .find(".sc-1k07fow-0.fVXBLf", { timeout: 10000 })
        .should("be.visible")
        .then(() => {
        cy.wrap(iframeBody).screenshot('chat-opened-state');
        });
        cy.wait(1500)

        // 5. Closing Chat
        cy.wrap(iframeBody)
            .find(".sc-1k07fow-0.fVXBLf")
            .should("be.visible")
            .click();
            cy.wait(1500)

        // 6.Checking of Closing Chat
        cy.wrap(iframeBody)
            .find('.StyledButton-sc-qe3ace-0') 
            .should("be.visible");
    });
}
} 

export default Affiliate;
