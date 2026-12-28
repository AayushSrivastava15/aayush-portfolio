/**
 * Google Apps Script — Portfolio Contact Form Receiver
 * -------------------------------------------------------------------------
 * Bound Spreadsheet: Aayush Portfolio - Contact Messages
 * Sheet URL: https://docs.google.com/spreadsheets/d/1gdDcHVU-Lq_wPUrVvzOzzCXKxigPpCbV8wyQ0Is2Vs0/edit
 *
 * Deployment Instructions (30 seconds):
 * 1. Open the Google Sheet above.
 * 2. Go to Extensions -> Apps Script.
 * 3. Delete any default code in Code.gs and paste this entire file.
 * 4. Click Deploy -> New deployment.
 * 5. Select type: "Web app".
 *    - Description: Portfolio Contact Form
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 6. Click Deploy -> Authorize access (allow your own Google account).
 * 7. Copy the generated Web App URL (https://script.google.com/macros/s/.../exec)
 *    and set VITE_GOOGLE_SHEET_WEBHOOK_URL in `.env.local`.
 */

const SPREADSHEET_ID = '1gdDcHVU-Lq_wPUrVvzOzzCXKxigPpCbV8wyQ0Is2Vs0';
const SHEET_NAME = 'Messages';
const NOTIFY_EMAIL = 'aayushsrivastava200315@gmail.com';
const SEND_EMAIL_NOTIFICATION = true;

const HEADERS = ['Timestamp', 'Name', 'Email', 'Subject', 'Message', 'Source'];

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function getOrCreateMessagesSheet() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet
      .getRange(1, 1, 1, HEADERS.length)
      .setFontWeight('bold')
      .setBackground('#111111')
      .setFontColor('#F5F5F5');
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function parsePayload(e) {
  if (e && e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (_err) {
      // Fall through to e.parameter if body wasn't JSON
    }
  }
  return (e && e.parameter) || {};
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Simple health-check endpoint so you can open the Web App URL in a browser.
 */
function doGet() {
  return jsonResponse({
    ok: true,
    service: 'Aayush Portfolio Contact Receiver',
    sheet: SHEET_NAME,
    timestamp: new Date().toISOString(),
  });
}

/**
 * Receives portfolio contact submissions and appends them to the single sheet.
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    return jsonResponse({
      ok: false,
      error: 'Server is busy saving another message. Please retry in a moment.',
    });
  }

  try {
    const payload = parsePayload(e);

    // Honeypot anti-spam check
    if (String(payload.companyWebsite || '').trim() !== '') {
      return jsonResponse({ ok: true, ignored: true });
    }

    const name = String(payload.name || '').trim();
    const email = String(payload.email || '').trim();
    const subject = String(payload.subject || '').trim() || '(No subject)';
    const message = String(payload.message || '').trim();
    const source = String(payload.source || '').trim() || 'Portfolio';

    if (!name) {
      return jsonResponse({ ok: false, error: 'Name is required.' });
    }
    if (!email || !isValidEmail(email)) {
      return jsonResponse({ ok: false, error: 'A valid email address is required.' });
    }
    if (!message) {
      return jsonResponse({ ok: false, error: 'Message cannot be empty.' });
    }

    const timestamp = new Date().toISOString();
    const sheet = getOrCreateMessagesSheet();
    sheet.appendRow([timestamp, name, email, subject, message, source]);

    // Optional instant email alert (failure here will never fail the Sheet write)
    if (SEND_EMAIL_NOTIFICATION && NOTIFY_EMAIL) {
      try {
        MailApp.sendEmail({
          to: NOTIFY_EMAIL,
          replyTo: email,
          subject: `[Portfolio Message] ${subject} — from ${name}`,
          body: [
            `New message submitted on your portfolio.`,
            ``,
            `Timestamp: ${timestamp}`,
            `Name:      ${name}`,
            `Email:     ${email}`,
            `Subject:   ${subject}`,
            `Source:    ${source}`,
            ``,
            `Message:`,
            message,
            ``,
            `View all messages:`,
            `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/edit`,
          ].join('\n'),
        });
      } catch (_mailErr) {
        // Keep the saved row valid even if MailApp quota or authorization is skipped
      }
    }

    return jsonResponse({
      ok: true,
      timestamp: timestamp,
    });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: err && err.message ? String(err.message) : 'Unexpected server error.',
    });
  } finally {
    lock.releaseLock();
  }
}
