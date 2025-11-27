Cypress.Commands.add("Login", (user) => {
  cy.session([user], () => {
    cy.visit("/");
    cy.get("h1").contains("Sign in to your account").should("exist");
    cy.contains("NO THANKS", { timeout: 5000 }).click({ force: true });

    cy.get("#email").type(user.email);
    cy.get("#password").type(user.password);

    cy.contains('[type="submit"]', "Sign in").click().wait(2000);
    cy.contains("Home").should("exist");
  });
});

Cypress.Commands.add("getDate", (addDays = 0) => {
  const date = new Date();

  //adding or removing days based on days passed to function
  //if no number is passed return current date
  date.setDate(date.getDate() + addDays);
  const day = date.getDate().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const year = date.getFullYear();
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");

  // Format the date in YYYY-MM-DDThh:mm format
  let DateTime = `${year}-${month}-${day}`;
  return DateTime;
});
