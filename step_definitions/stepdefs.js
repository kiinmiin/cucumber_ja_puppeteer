const { Given, When, Then, After } = require('@cucumber/cucumber');
const puppeteer = require('puppeteer');
const assert = require('assert');

let browser;
let page;
let initialUrl;

After(async function () {
  if (browser) {
    await browser.close();
  }
});

Given('I am on the home page', async function () {
  browser = await puppeteer.launch({ headless: true });
  page = await browser.newPage();
  await page.goto('http://localhost:3001/');
  initialUrl = page.url();
});

Given('I am on the login page', async function () {
  browser = await puppeteer.launch({ headless: true });
  page = await browser.newPage();
  await page.goto('http://localhost:3001/login');
  initialUrl = page.url();
});

Given('I am on the contact page', async function () {
  browser = await puppeteer.launch({ headless: true });
  page = await browser.newPage();
  await page.goto('http://localhost:3001/contact');
  initialUrl = page.url();
});

When('I click on the {string} link', async function (linkText) {
  await page.click(`text=${linkText}`);
});

When('I enter username {string} and password {string}', async function (username, password) {
  await page.type('input[name="username"]', username);
  await page.type('input[name="password"]', password);
});

When('I click the {string} button', async function (buttonText) {
  await page.click(`button[type="submit"]`);
  try {
    await page.waitForNavigation({ timeout: 2000 });
  } catch (e) {
    // No navigation occurred, possibly due to validation
  }
});

When('I leave the username and password fields empty', async function () {
  // Do nothing, fields are empty by default
});

When('I fill in the contact form with valid data', async function () {
  await page.type('input[name="name"]', 'Test User');
  await page.type('input[name="email"]', 'test@example.com');
  await page.type('textarea[name="message"]', 'This is a test message');
});

When('I leave required fields empty', async function () {
  // Do nothing, fields are empty by default
});

Then('I should be on the login page', async function () {
  const url = page.url();
  assert(url === 'http://localhost:3001/login', `Expected URL to include /login, but got ${url}`);
});

Then('I should be on the contact page', async function () {
  const url = page.url();
  assert(url === 'http://localhost:3001/contact', `Expected URL to include /contact, but got ${url}`);
});

Then('I should be on the home page', async function () {
  const url = page.url();
  assert(url === 'http://localhost:3001/', `Expected URL to be home, but got ${url}`);
});

Then('I should be redirected to the dashboard page', async function () {
  const url = page.url();
  assert(url === 'http://localhost:3001/dashboard', `Expected URL to include /dashboard, but got ${url}`);
});

Then('I should see an error message {string}', async function (errorMessage) {
  const url = page.url();
  assert(url.startsWith('http://localhost:3001/login?error=1'), `Expected URL to be login with error, but got ${url}`);
  const errorElement = await page.$('#error');
  const isVisible = await page.evaluate(el => el.style.display !== 'none', errorElement);
  assert(isVisible, 'Error message should be visible');
  const text = await page.evaluate(el => el.textContent, errorElement);
  assert(text.includes(errorMessage), `Expected error message to include "${errorMessage}", but got "${text}"`);
});

Then('the form should not submit and show validation errors', async function () {
  const url = page.url();
  assert(url === initialUrl, `Should still be on the initial page, but got ${url}`);
});

Then('I should see a success message {string}', async function (successMessage) {
  const url = page.url();
  assert(url.startsWith('http://localhost:3001/contact?success=1'), `Expected URL to be contact with success, but got ${url}`);
  const successElement = await page.$('#success');
  const isVisible = await page.evaluate(el => el.style.display !== 'none', successElement);
  assert(isVisible, 'Success message should be visible');
  const text = await page.evaluate(el => el.textContent, successElement);
  assert(text.includes(successMessage), `Expected success message to include "${successMessage}", but got "${text}"`);
});

Then('the contact form should be visible', async function () {
  const form = await page.$('form');
  assert(form, 'Contact form should be visible');
});