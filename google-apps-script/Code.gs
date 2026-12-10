/**
 * RSVP backend for the Dashrath & Avani wedding site.
 *
 * What this does:
 *  1. Receives the RSVP form data (POST request) from index.html
 *  2. Appends a new row to a "RSVP Responses" sheet in this spreadsheet
 *  3. Emails a notification to NOTIFY_EMAIL for every new RSVP (skipped until you set a real address)
 *
 * Setup instructions are in GOOGLE_SHEET_SETUP.md
 */

const SHEET_NAME = "RSVP Responses";
// The Google Sheet to write to. Needed when the script was created from script.google.com
// (not via Extensions > Apps Script inside the sheet). It is the long ID in the sheet's URL:
// docs.google.com/spreadsheets/d/<THIS_PART>/edit
const SPREADSHEET_ID = "17fWPa_MxaL8edP4B1Sgn3sDeyPASFPO43KPoZ8JAVyc";
// TODO: replace with the email address that should receive RSVP notifications.
const NOTIFY_EMAIL = "YOUR_EMAIL_HERE@example.com";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    const sheet = getOrCreateSheet_();
    sheet.appendRow([
      new Date(),
      data.name || "",
      data.phone || "",
      data.guests || "",
      data.attending === "yes" ? "Joyfully Yes" : "Regretfully No",
      data.message || ""
    ]);

    sendNotificationEmail_(data);

    return ContentService
      .createTextOutput(JSON.stringify({ result: "success" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: "error", error: String(error) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Lets you open the Web App URL directly in a browser to sanity-check it's deployed.
function doGet(e) {
  return ContentService.createTextOutput("RSVP endpoint is live.");
}

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(["Timestamp", "Name", "Phone", "Guests", "Attending", "Message"]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function sendNotificationEmail_(data) {
  // Don't try to send mail until a real address has been set above.
  if (!NOTIFY_EMAIL || NOTIFY_EMAIL.indexOf("YOUR_EMAIL_HERE") === 0) return;

  const attendingLabel = data.attending === "yes" ? "Joyfully Yes 🎉" : "Regretfully No";
  const subject = `New RSVP from ${data.name || "a guest"} — ${attendingLabel}`;
  const body =
    "A new RSVP just came in for Dashrath & Avani's wedding:\n\n" +
    "Name: " + (data.name || "-") + "\n" +
    "Phone: " + (data.phone || "-") + "\n" +
    "Guests: " + (data.guests || "-") + "\n" +
    "Attending: " + attendingLabel + "\n" +
    "Message: " + (data.message || "(none)") + "\n\n" +
    "Submitted: " + new Date().toLocaleString();

  MailApp.sendEmail(NOTIFY_EMAIL, subject, body);
}

// Run this once from the editor (select testRsvp > Run) to confirm rows are written
// and to grant the permissions the script needs.
function testRsvp() {
  doPost({ postData: { contents: JSON.stringify({
    name: "Test Guest", phone: "+910000000000", guests: "1", attending: "yes", message: "Test row"
  }) } });
}
