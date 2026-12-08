/**
 * RSVP & Guestbook backend for the Anand & Sharon wedding invitation (Google Apps Script).
 * - RSVP submissions append to "RSVP Responses".
 * - Guestbook wishes append to "Guestbook Wishes" with Status = "Pending" for moderation.
 * - GET ?action=wishes returns only rows where Status is "Approved" (anonymously by default).
 */
const RSVP_SHEET_NAME = 'RSVP Responses';
const GUESTBOOK_SHEET_NAME = 'Guestbook Wishes';
const NOTIFY_EMAIL = ''; // Optional: add an email address to receive notifications

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);

    if (d.type === 'guestbook') {
      const wish = sanitizeText_(d.wish, 500);
      if (!wish) {
        return json_({ result: 'error', error: 'Wish message is required.' });
      }
      const name = sanitizeText_(d.name, 60) || 'Anonymous';
      const gbSheet = getGuestbookSheet_();
      gbSheet.appendRow([new Date(), name, wish, 'Pending']);

      if (NOTIFY_EMAIL) {
        MailApp.sendEmail(
          NOTIFY_EMAIL,
          'New Guestbook Wish (Pending Approval)',
          'From: ' + name + '\nWish: ' + wish + '\n\nApprove in the "Guestbook Wishes" sheet by changing Status to Approved.'
        );
      }
      return json_({ result: 'success', moderated: true });
    }

    const sheet = getRsvpSheet_();
    sheet.appendRow([
      new Date(),
      d.name || '',
      d.phone || '',
      d.guests || '',
      d.hindu || '',
      d.christian || '',
      d.reception || '',
      d.message || ''
    ]);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(
        NOTIFY_EMAIL,
        'New RSVP — ' + (d.name || 'Guest'),
        'Name: ' + (d.name || '') +
        '\nPhone: ' + (d.phone || '') +
        '\nGuests: ' + (d.guests || '') +
        '\nHindu Wedding Ceremony: ' + (d.hindu || '') +
        '\nChristian Wedding Ceremony: ' + (d.christian || '') +
        '\nWedding Reception: ' + (d.reception || '') +
        '\nWishes: ' + (d.message || '(none)')
      );
    }
    return json_({ result: 'success' });
  } catch (err) {
    return json_({ result: 'error', error: String(err) });
  }
}

function doGet(e) {
  try {
    const action = e && e.parameter && e.parameter.action;
    if (action === 'wishes') {
      const gbSheet = getGuestbookSheet_();
      const rows = gbSheet.getDataRange().getValues();
      const approved = [];
      for (let i = rows.length - 1; i >= 1; i--) {
        const status = String(rows[i][3] || '').trim().toLowerCase();
        const wish = String(rows[i][2] || '').trim();
        if (status === 'approved' && wish) {
          approved.push({
            wish: wish,
            createdAt: rows[i][0] ? new Date(rows[i][0]).toISOString() : ''
          });
        }
      }
      return json_({ result: 'success', count: approved.length, wishes: approved });
    }
    return ContentService.createTextOutput('Anand & Sharon RSVP & Guestbook endpoint is live.');
  } catch (err) {
    return json_({ result: 'error', error: String(err) });
  }
}

function sanitizeText_(val, maxLen) {
  return String(val || '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

function json_(o) {
  return ContentService
    .createTextOutput(JSON.stringify(o))
    .setMimeType(ContentService.MimeType.JSON);
}

function getRsvpSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(RSVP_SHEET_NAME);
  if (!s) {
    s = ss.insertSheet(RSVP_SHEET_NAME);
    s.appendRow([
      'Timestamp',
      'Name',
      'Phone',
      'Guests',
      'Hindu Wedding Ceremony',
      'Christian Wedding Ceremony',
      'Wedding Reception',
      'Wishes'
    ]);
    s.setFrozenRows(1);
  }
  return s;
}

function getGuestbookSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(GUESTBOOK_SHEET_NAME);
  if (!s) {
    s = ss.insertSheet(GUESTBOOK_SHEET_NAME);
    s.appendRow(['Timestamp', 'Name', 'Wish', 'Status']);
    s.setFrozenRows(1);
  }
  return s;
}
