# Free Website Downtime Alerts on Your Phone (Google Apps Script + Pushimo)

**Get a push notification on your phone the moment your website goes down, and another one when it is back up.** This free uptime monitor is a small Google Apps Script that checks your site every 5 minutes from Google's cloud and sends website down notifications through [Pushimo](https://pushimo.com/). No server, no credit card, about 10 minutes to set up.

<p align="center">
  <img src="assets/how-it-works.svg" alt="Website downtime alert flow: the website returns error 503, Google Apps Script notices on its 5 minute check and a Site down push notification appears on the phone, then a Back up notification" width="100%">
</p>

📖 Full illustrated guide: **[How to get instant website downtime alerts on your phone](https://pushimo.com/website-downtime-alerts/)**

---

## Contents

- [What this script does](#what-this-script-does)
- [How website downtime alerts work](#how-website-downtime-alerts-work)
- [What you need](#what-you-need)
- [Setup, step by step](#setup-step-by-step)
  - [Step 1: Get your free Pushimo API key](#step-1-get-your-free-pushimo-api-key)
  - [Step 2: Paste the script in Google Apps Script](#step-2-paste-the-script-in-google-apps-script)
  - [Step 3: Run a test and approve the Google permission](#step-3-run-a-test-and-approve-the-google-permission)
  - [Step 4: Check your website every 5 minutes](#step-4-check-your-website-every-5-minutes)
- [Why Google shows a permission warning](#why-google-shows-a-permission-warning)
- [What the alerts look like](#what-the-alerts-look-like)
- [Is it really free?](#is-it-really-free)
- [Customize it](#customize-it)
- [Troubleshooting](#troubleshooting)
- [FAQ](#faq)

---

## What this script does

- ✅ **Checks your websites every 5 minutes** with a free Google Apps Script time-driven trigger.
- 🔴 **Sends a high-priority "Site down" push** when a site does not answer or returns a server error (500 or higher).
- 🟢 **Sends a "Back up" push** when the site works again, with how many minutes it was down.
- 🛡️ **No false alarms:** before it alerts you, it waits 20 seconds and checks a second time.
- 🔕 **No spam:** one alert when the site breaks, one when it is fixed. Nothing every 5 minutes in between.
- 🌐 **Monitors several websites** from one script.
- 💸 **Free:** runs on a free Google account and the free Pushimo plan.

## How website downtime alerts work

A website cannot report its own downtime: if your server is down, nothing on it can send you a message. So the check must run **somewhere else**. This script runs in Google's cloud, far from your hosting:

1. Every 5 minutes, Google runs `checkWebsites`, which visits each address in your list.
2. If a site fails twice in a row, the script remembers it as down and calls the [Pushimo push API](https://pushimo.com/push-notification-api/) once.
3. Pushimo delivers the notification to your phone (and to [Pushimo Desktop](https://pushimo.com/desktop/) on Mac or Windows, if you use it).
4. When the site answers again, you get one "Back up" notification and the script forgets the outage.

## What you need

| | |
|---|---|
| **A free Pushimo account** | [Sign up](https://pushimo.com/signup/), no credit card |
| **The Pushimo app on your phone** | From the [download page](https://pushimo.com/download/) |
| **A free Google account** | A Gmail address is enough |
| **Your website address** | For example `https://www.example.com/` |

## Setup, step by step

### Step 1: Get your free Pushimo API key

1. Log in to [pushimo.com](https://pushimo.com/) and open **Dashboard › API keys**.
2. Click **Create API key**, then **Copy**. The key starts with `pak_live_`.
3. Make sure your phone is linked in the Pushimo app.

> 🔒 **Keep your key secret.** Anyone who has it can send notifications to your phone. Your Apps Script project is private to your Google account, so the key is safe there. **Never commit your real key to GitHub.**

### Step 2: Paste the script in Google Apps Script

1. Go to **[script.google.com](https://script.google.com/)** and sign in.
2. Click **New project**. Click **Untitled project** at the top and rename it **Website monitor**.
3. Delete the code already in the editor and paste the full content of [`website-monitor.gs`](website-monitor.gs).
4. Change the two lines at the top:

   ```js
   const SITES = [
     'https://www.example.com/',          // your website (add one line per site)
   ];
   const KEY = 'pak_live_PASTE_YOUR_KEY';  // your Pushimo API key
   ```

5. Click the **Save** icon (💾).

### Step 3: Run a test and approve the Google permission

1. In the function menu at the top of the editor, choose **`testPush`** and click **Run**.
2. Google asks for permission the first time. Follow the 4 clicks below.
3. Your phone receives **"Test from your website monitor"**. The log at the bottom shows `Pushimo answered 202`.
4. Now choose **`checkWebsites`** and click **Run** once. If your site is online, nothing is sent, and that is exactly right.

<p align="center">
  <img src="assets/google-permission.svg" alt="Approving the Google Apps Script permission: Review permissions, Advanced, Go to Website monitor (unsafe), Allow" width="100%">
</p>

| Click | What you see |
|---|---|
| **1. Review permissions** | "Authorization required". Choose your Google account. |
| **2. Advanced** | "Google hasn't verified this app". Click the small **Advanced** link at the bottom left. |
| **3. Go to Website monitor (unsafe)** | The link appears under the warning. Click it. |
| **4. Allow** | Google lists "Connect to an external service". Click **Allow**. |

The next section explains why this warning appears and why it is safe to approve your own script.

### Step 4: Check your website every 5 minutes

1. In the left menu, click **Triggers** (the alarm clock icon ⏰).
2. Click **Add Trigger** at the bottom right.
3. Set:
   - Function to run: **`checkWebsites`**
   - Event source: **Time-driven**
   - Type of time based trigger: **Minutes timer**
   - Minute interval: **Every 5 minutes**
4. Click **Save**. If Google asks for permission again, approve it the same way as in step 3.

<p align="center">
  <img src="assets/trigger.svg" alt="Google Apps Script time-driven trigger set to run checkWebsites every 5 minutes" width="100%">
</p>

That's it. Your free website monitoring is live. Google's own guide: [Installable triggers](https://developers.google.com/apps-script/guides/triggers/installable).

## Why Google shows a permission warning

When you run the script for the first time, Google stops you with **"Google hasn't verified this app"**. It looks scary, but it is normal for any personal Apps Script that talks to the internet.

**Why the script needs a permission**

The script uses Google's `UrlFetchApp` service for exactly two things:

1. **Visiting your website** to see if it answers.
2. **Calling the Pushimo API** (`api.pushimo.com`) to send the notification.

Google calls this **"Connect to an external service"**. Any script that reaches a website outside Google needs it, so Google asks you first.

**Why it says "unverified"**

Google verifies apps that are published for many people. This "app" is your own copy of the script, in your own Google account, and only you run it. Nobody else has reviewed it, so Google shows the warning. **The developer is you.** That is why you click **Advanced** and then **Go to Website monitor (unsafe)**.

**What the script can and cannot do**

| ✅ It can | ❌ It cannot |
|---|---|
| Visit the website addresses in `SITES` | Read your Gmail, Drive, Docs or Contacts |
| Send a notification through the Pushimo API | Access your Google password |
| Store which sites are down (in the script's own settings) | Run for anyone except you |

The code is short and fully readable in [`website-monitor.gs`](website-monitor.gs), so you can check every line before you approve.

**How to remove the access later**

Open [Google Account › Third-party connections](https://myaccount.google.com/connections), find **Website monitor** and remove its access. Deleting the trigger or the project also stops the checks.

## What the alerts look like

| Event | Notification | Priority |
|---|---|---|
| Site stops answering | **Site down: example.com** · "It answers with error 503." or "It cannot be reached." | High (red bar) |
| Site works again | **Back up: example.com** · "Your site is answering again after about 4 min." | Normal |
| Manual test | **Test from your website monitor** | Normal |

Tap the notification to open your website. Every alert also stays in the Pushimo app, so you keep a simple outage history.

## Is it really free?

- **Pushimo:** the Free plan includes **100 sends per month**. The script only sends when something changes, so each outage costs **2 sends** (down and back up), enough for up to 50 outages a month. See [pricing](https://pushimo.com/pricing/) if you want more sends or devices.
- **Google:** free accounts get 90 minutes of trigger run time and 20,000 URL fetches per day ([Apps Script quotas](https://developers.google.com/apps-script/guides/services/quotas)). One check every 5 minutes is 288 short visits a day, a small part of that.
- **Every 5 minutes is the sweet spot.** Every minute is possible, but it uses much more of the daily run time.

## Customize it

**Monitor more websites:** add one line per site.

```js
const SITES = [
  'https://www.example.com/',
  'https://shop.example.com/',
  'https://blog.example.com/',
];
```

**Change the notification source name:** edit `source: 'Website monitor'` in `sendPush`. Pushimo groups notifications by source in the app.

**Check less or more often:** change the trigger interval (every 1, 5, 10, 15 or 30 minutes).

## Troubleshooting

| Problem | Fix |
|---|---|
| The test push does not arrive | Check the key is pasted in full between the quotes, your phone is linked in the Pushimo app, and notifications are allowed for Pushimo in your phone settings. |
| Log shows `Pushimo answered 401` | The API key is wrong or was deleted. Create a new one in Dashboard › API keys. |
| Log shows `Pushimo answered 402` | You used all your monthly sends. Wait for the monthly reset or [upgrade your plan](https://pushimo.com/pricing/). |
| You get "cannot be reached" right after setup | Check the address in `SITES` is a full URL that starts with `https://`. |
| No alert during an outage | Check that the trigger exists (Triggers page) and look at **Executions** in the left menu for errors. |
| Alert says "cannot be reached" but the site works for you | Some firewalls block Google's servers. Allow Google Apps Script in your firewall or security plugin. |

## FAQ

**How can I get notified when my website is down?**
Use an outside checker, like this free Google Apps Script, that visits your site every few minutes and sends a push notification to your phone through Pushimo when the site stops answering.

**Is there a free way to monitor website uptime?**
Yes. This script runs on a free Google account and the free Pushimo plan. It costs nothing and needs no server.

**Will I get an alert every 5 minutes while my site is down?**
No. You get one "Site down" alert and one "Back up" alert per outage.

**Can I monitor more than one website?**
Yes. Add one line per website in `SITES`.

**Can I get website downtime alerts on my computer too?**
Yes. Install [Pushimo Desktop](https://pushimo.com/desktop/) on Mac or Windows and link it to the same account.

**I use WordPress. Is there an easier way?**
The [Pushimo WordPress plugin](https://pushimo.com/wordpress/) includes a built-in Website Health Check on its paid plans: one switch, checks from Pushimo's servers, plus SSL and domain expiry reminders.

## More guides

- [Website downtime alerts, full illustrated guide](https://pushimo.com/website-downtime-alerts/)
- [Cloudflare health check alerts on your phone](https://pushimo.com/cloudflare-health-check-push-notifications/)
- [Send push notifications from any script](https://pushimo.com/send-push-notifications-from-any-script-rest-api/)
- [Push notification API](https://pushimo.com/push-notification-api/)
- [Pushimo documentation](https://pushimo.com/docs/)

## License

[MIT](LICENSE). Free to use, copy and change.

---

<p align="center"><b>Pushimo</b> · Push notifications to your phone and desktop from websites, servers, scripts and apps · <a href="https://pushimo.com/">pushimo.com</a></p>
