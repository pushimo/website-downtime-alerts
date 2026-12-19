/**
 * Free website downtime alerts with Google Apps Script + Pushimo
 * https://github.com/pushimo/website-downtime-alerts
 *
 * Checks your websites every few minutes (with a time-driven trigger) and
 * sends a push notification to your phone ONLY when a site goes down and
 * when it comes back up. No server needed. Works on the free Pushimo plan.
 *
 * Setup guide: https://pushimo.com/website-downtime-alerts/
 *
 * 1. Put your website address(es) in SITES.
 * 2. Put your Pushimo API key in KEY (Dashboard > API keys on pushimo.com).
 * 3. Run testPush once and allow the permission Google asks for.
 * 4. Add a trigger: checkWebsites, Time-driven, Minutes timer, Every 5 minutes.
 */

const SITES = [
  'https://www.example.com/',          // your website (add one line per site)
];
const KEY = 'pak_live_PASTE_YOUR_KEY';  // your Pushimo API key (keep it secret)

/** Runs on the trigger: checks every site and pushes only when something changes. */
function checkWebsites() {
  const memory = PropertiesService.getScriptProperties();
  SITES.forEach(function (site) {
    const wasDown = memory.getProperty(site) !== null;
    let problem = testSite(site);
    if (problem && !wasDown) {
      Utilities.sleep(20000);           // wait 20 seconds and try again: no false alarms
      problem = testSite(site);
    }
    if (problem && !wasDown) {
      memory.setProperty(site, String(Date.now()));
      sendPush('Site down: ' + hostOf(site), problem, 'high', site);
    } else if (!problem && wasDown) {
      const minutes = Math.max(1, Math.round((Date.now() - Number(memory.getProperty(site))) / 60000));
      memory.deleteProperty(site);
      sendPush('Back up: ' + hostOf(site), 'Your site is answering again after about ' + minutes + ' min.', 'normal', site);
    }
  });
}

/** Returns '' when the site works, or a short reason when it does not. */
function testSite(site) {
  try {
    const res = UrlFetchApp.fetch(site, { muteHttpExceptions: true, followRedirects: true });
    const code = res.getResponseCode();
    return code >= 500 ? 'It answers with error ' + code + '.' : '';
  } catch (e) {
    return 'It cannot be reached.';
  }
}

/** Sends one push notification through the Pushimo API. */
function sendPush(title, message, priority, site) {
  const res = UrlFetchApp.fetch('https://api.pushimo.com/v1/push', {
    method: 'post',
    payload: { key: KEY, source: 'Website monitor', title: title, message: message, priority: priority, url: site },
    muteHttpExceptions: true,
  });
  console.log('Pushimo answered ' + res.getResponseCode());
}

function hostOf(site) {
  return site.replace(/^https?:\/\//, '').replace(/\/.*$/, '');
}

/** Run this once by hand to check that notifications reach your phone. */
function testPush() {
  sendPush('Test from your website monitor', 'If you can read this, your downtime alerts work.', 'normal', SITES[0]);
}
