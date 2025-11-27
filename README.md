# Automation Testing

![JavaScript](https://img.shields.io/badge/language-JavaScript-blue)

This repository contains automation testing scripts and configurations for the FundingPips project. The tests are written in JavaScript and use appropriate testing frameworks and libraries to ensure the reliability and functionality of the project.

## Table of Contents

1. [Introduction](#introduction)
2. [Technologies Used](#technologies-used)
3. [Setup Instructions](#setup-instructions)
4. [Running Tests](#running-tests)
5. [Directory Structure](#directory-structure)

## Introduction

This repository is dedicated to automation testing for the FundingPips project. It includes various test cases and scripts to validate the functionality and performance of the application. The goal is to ensure that all features work as expected and to catch any bugs or issues early in the development process.

## Technologies Used

The following technologies are used in this repository:

- **JavaScript**: The primary programming language for writing tests.
- **Cypress**: The framework used for writing and running tests.

## Setup Instructions

Follow these steps to set up the project on your local machine:

1. **Clone the repository**:

   ```bash
   git clone https://github.com/fundingpips/FrontEnd-Automation.git
   cd CRM
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Configure environment variables**:

   1. Duplicate `cypress.env.example.json` file.
   2. Rename the duplicated file to `cypress.env.json`.
   3. Add your Credentials in the file.

   ```json
   {
     "userCredentials": {
       "email": "",
       "password": ""
     },

     "tradingPlatformUrl": {
       "email": ""
     }
   }
   ```

## Running Tests

To run the tests, use the following commands:

- **Open Cypress**:

  ```bash
  npm run cypress-open
  ```

- **Run Cypress tests in headless mode**:

  ```bash
  npm run cypress-headless
  ```

- **Run Cypress tests in headed mode**:
  ```bash
  npm run cypress-headed
  ```

You can also run specific tests or test suites by specifying the test file or directory:

```bash
npm run path/to/test-file.js
```

## Directory Structure

The directory structure of the repository is as follows:

```
CRM/
├── cypress/             # Cypress configuration and tests
│   ├── e2e/             # Tests
│   ├── fixtures/        # Test data
│   ├── pages/           # Link files to tests
│   └── support/         # Support files
├── .env                 # Environment variables file
├── cypress.json         # Cypress configuration file
├── package.json         # Project metadata and dependencies
├── README.md            # This README file
└── [Other files and directories] # Other files and directories specific to the project
```
