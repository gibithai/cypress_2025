class Settings {
  getSettingsProfilePage() {
    return cy.get('button:contains("Profile")');
  }

  getTitleField() {
    return cy.get("#title");
  }

  getFirstNameField() {
    return cy.get("#first_name");
  }

  getLastNameField() {
    return cy.get("#last_name");
  }

  getDateOfBirthField() {
    return cy.get("#birthdate");
  }

  getPreferredTimeZoneField() {
    return cy.get("#timezone");
  }

  getStreetField() {
    return cy.get("#street");
  }

  getPostealCodeField() {
    return cy.get("#postal_code");
  }

  getCityField() {
    return cy.get("#city");
  }

  getCountryField() {
    return cy.get("#country");
  }

  getUpdateButton() {
    return cy.get("button.bg-blue-600").contains("Update");
  }

  getSuccessToast() {
    return cy.contains("Profile Updated!");
  }

  getErrorMessage() {
    return cy.get(".text-red-600");
  }

  getSettingSecurityTab() {
    return cy.get('button:contains("Security")');
  }

  getSettingPaymentHistoryTab() {
    return cy.get('button:contains("Payment History")');
  }

  getSettingDiscordTab() {
    return cy.get('button:contains("Discord")');
  }

  getInvoiceButton() {
    return cy.get(".bg-blue-500.text-white");
  }

  getEmailField() {
    return cy.get("#email");
  }

  getUpdateAddressField() {
    return cy.contains("Update Address");
  }

  getDiscordTabTitle() {
    return cy.get('h3:contains("Connect To Discord")');
  }

  getConnectButton() {
    return cy.get('button:contains("Connect")');
  }

  getDiscordNotConnectedText() {
    return cy.get('span:contains("Not Connected")');
  }

  getDiscordDisconnectAlert() {
    return cy.get('span:contains("Disconnecting discord will remove all your existing roles.")');
  }

  verifyDefaultProfileData() {
    this.getSettingsProfilePage().click();

    this.getTitleField().should("have.value", "Mr.");
    this.getFirstNameField().should("have.value", "Konstantin");
    this.getLastNameField().should("have.value", "Ushak");
    this.getDateOfBirthField().should("have.value", "1987-07-27");
    this.getPreferredTimeZoneField().should("have.value", "Europe/Minsk");
    this.getStreetField().should("have.value", "Gomel");
    this.getPostealCodeField().should("have.value", "246000");
    this.getCityField().should("have.value", "Gomel");
    this.getCountryField().should("have.value", "BY");
  }

  verifyUpdateProfile() {
    this.getTitleField().should("be.visible").select("Mrs.");
    this.getFirstNameField().clear().type("Key Changed First Name");
    this.getLastNameField().clear().type("Key Changed Last Name");
    this.getDateOfBirthField().clear().type("1990-03-17");
    this.getPreferredTimeZoneField().should("exist").select("Asia/Taipei");
    this.getStreetField().clear().type("Saragishvili");
    this.getPostealCodeField().clear().type("232700");
    this.getCityField().clear().type("Batumi");
    this.getCountryField().select("Georgia");
    this.getUpdateButton().should("be.visible").click();

    this.getSuccessToast().should("be.visible");
  }

  verifyEmptyFormValidation() {
    this.getFirstNameField().clear();
    this.getLastNameField().clear();
    this.getStreetField().clear();
    this.getCityField().clear();
    this.getPostealCodeField().clear();

    this.getUpdateButton().click();

    cy.get('.text-red-500:contains("This field is required")')
      .should("have.length.at.least", 1)
      .each(($el) => {
        cy.wrap($el).should("be.visible");
      });
  }

  verifySettingsPageElements() {
    this.getSettingsProfilePage().should("have.text", "Profile").and("be.visible").click();
    cy.url().should("include", "/settings");

    this.getSettingSecurityTab().should("have.text", "Security").and("be.visible").click();
    cy.contains("Change Password").should("be.visible");
  }

  verifyPaymentsHistoryTab() {
    this.getSettingPaymentHistoryTab().should("have.text", "Payment History").and("be.visible").click();

    cy.get("body").then(($body) => {
      if ($body.text().includes("No payments")) {
        cy.get("tr th:contains('No payments')").should("be.visible");
      } else {
        cy.get("table").then(() => {
          cy.get("thead tr").within(() => {
            cy.contains("th", "Payment ID").should("be.visible");
            cy.contains("th", "Amount Paid").should("be.visible");
            cy.contains("th", "State").should("be.visible");
            cy.contains("th", "Requested Date").should("be.visible");
            cy.contains("th", "Payment Date").should("be.visible");
          });

          cy.get("tbody tr").then(($rows) => {
            cy.wrap($rows).each(($row) => {
              const paymentId = $row.find("td").eq(0).text().trim();
              const amountPaid = $row.find("td").eq(1).text().trim();
              const state = $row.find("td").eq(2).text().trim();
              const requestedDate = $row.find("td").eq(3).text().trim();
              const paymentDate = $row.find("td").eq(4).text().trim();

              expect(paymentId).to.not.be.empty;
              expect(amountPaid).to.not.be.empty;
              expect(state).to.not.be.empty;
              expect(requestedDate).to.not.be.empty;
              expect(paymentDate).to.not.be.empty;
            });
          });
        });
        this.verifyInvoice();
      }
    });
  }

  verifyInvoice() {
    const downloadFolder = Cypress.config("downloadsFolder");

    cy.task("deleteAllFile", downloadFolder);

    this.getInvoiceButton().should("be.visible").contains("Invoice").click();

    this.verifyDownload(10);

    cy.task("downloadedFile", downloadFolder).then((files) => {
      const invoiceFile = files.find((file) => /^Invoice-.*\.pdf$/.test(file));
      expect(invoiceFile, "Invoice PDF should be downloaded").to.exist;

      const filePath = `${downloadFolder}/${invoiceFile}`;

      cy.task("extractTextFromInvoice", filePath).then((extractedText) => {
        const paymentProvider = extractedText.match(/Payment Provider\s*([^\n]+)/);
        expect(paymentProvider[1].trim()).to.equal("Paymaxis");

        const paymentMethod = extractedText.match(/Payment Method\s*([^\n]+)/);
        expect(paymentMethod[1].trim()).to.equal("Basic Card");

        const name = extractedText.match(/Payment Details\*\*.*?[\r\n]+([^\r\n]+)/);
        expect(name[1].trim(), "Name should exist after 'Payment Details'").to.not.be.empty;

        const amountPaid = extractedText.match(/Total Amount\s*[\$]?\s*([0-9]+\.[0-9]{2})/);
        expect(amountPaid[1], "Amount should match XX.XX format").to.not.be.empty;
      });
    });
  }

  resetProfileData() {
    this.getSettingsProfilePage().click();

    this.getTitleField().should("be.visible").select("Mr.");
    this.getFirstNameField().clear().type("Konstantin");
    this.getLastNameField().clear().type("Ushak");
    this.getDateOfBirthField().clear().type("1987-07-27");
    this.getPreferredTimeZoneField().select("Europe/Minsk");
    this.getStreetField().clear().type("Gomel");
    this.getPostealCodeField().clear().type("246000");
    this.getCityField().clear().type("Gomel");
    this.getCountryField().select("BY");

    this.getUpdateButton().click();
    this.getSuccessToast().should("be.visible").wait(500);
  }

  verifyUpdatedProfileData() {
    this.getSettingsProfilePage().click();

    this.getTitleField().should("have.value", "Mrs.");
    this.getFirstNameField().should("have.value", "Key Changed First Name");
    this.getLastNameField().should("have.value", "Key Changed Last Name");
    this.getDateOfBirthField().should("have.value", "1990-03-17");
    this.getPreferredTimeZoneField().should("have.value", "Asia/Taipei");
    this.getStreetField().should("have.value", "Saragishvili");
    this.getPostealCodeField().should("have.value", "232700");
    this.getCityField().should("have.value", "Batumi");
    this.getCountryField().should("have.value", "Georgia");
  }

  verifyDiscordPage() {
    this.getSettingDiscordTab().should("have.text", "Discord").and("be.visible").click();
    this.getDiscordTabTitle().should("be.visible");

    cy.get("body").then(($body) => {
      if ($body.find('button:contains("Connect")').length > 0) {
        this.getConnectButton().should("be.visible").and("have.text", "Connect");
        cy.contains("button", "Connect").should("be.visible");
        this.getDiscordNotConnectedText().should("be.visible");
      } else {
        this.getDiscordDisconnectAlert().should("be.visible");
      }
    });
  }

  verifyDownload(tries) {
    if (tries <= 0) {
      throw new Error("Failed to verify the certificate after multiple attempts.");
    }

    cy.task("downloadedFile", Cypress.config("downloadsFolder")).then((files) => {
      const invoiceFile = files.find((file) => /^Invoice-.*\.pdf$/.test(file));

      if (invoiceFile) {
        // File found, return successfully
        return;
      } else {
        // Wait and try again
        cy.wait(3000);
        this.verifyDownload(tries - 1);
      }
    });
  }
}

export default Settings;
