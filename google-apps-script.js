// ═══════════════════════════════════════════════════════════════
// Owner Financial — Quiz Lead Capture (Google Apps Script)
// ═══════════════════════════════════════════════════════════════
//
// This script receives POST requests from your quiz landing page
// and appends each submission as a new row in the active sheet.
//
// SETUP INSTRUCTIONS:
//
// 1. Open Google Sheets → create a new spreadsheet
// 2. Name it "Owner Financial Quiz Leads" (or whatever you prefer)
// 3. Add these headers in Row 1 (columns A through I):
//
//    A: Timestamp
//    B: First Name
//    C: Last Name
//    D: Email
//    E: Phone
//    F: Business Type
//    G: Annual Revenue
//    H: Employees
//    I: Financial Priority
//    J: Investable Assets
//    K: Timeline
//
// 4. Go to Extensions → Apps Script
// 5. Delete any code in the editor and paste this entire file
// 6. Click "Deploy" → "New deployment"
// 7. Click the gear icon → select "Web app"
// 8. Set:
//      - Description: "Quiz Lead Capture"
//      - Execute as: "Me"
//      - Who has access: "Anyone"
// 9. Click "Deploy" → authorize when prompted
// 10. Copy the Web App URL — it looks like:
//     https://script.google.com/macros/s/AKfycb.../exec
// 11. Paste that URL into your index.html where it says:
//     YOUR_GOOGLE_APPS_SCRIPT_URL_HERE
//
// That's it! Every quiz submission will now add a row to your sheet.
// ═══════════════════════════════════════════════════════════════

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      new Date(),                           // A: Timestamp
      data.firstName    || '',              // B: First Name
      data.lastName     || '',              // C: Last Name
      data.email        || '',              // D: Email
      data.phone        || '',              // E: Phone
      data.businessType || '',              // F: Business Type
      data.revenue      || '',              // G: Annual Revenue
      data.employees    || '',              // H: Employees
      data.priority     || '',              // I: Financial Priority
      data.assets       || '',              // J: Investable Assets
      data.timeline     || ''               // K: Timeline
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Required for CORS preflight (not always called, but good to have)
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', message: 'Quiz lead endpoint is active.' }))
    .setMimeType(ContentService.MimeType.JSON);
}
