# Client brief forms

Forms that new clients fill in on their phone before their website is designed.

| Client | Page | Questions |
|---|---|---|
| Accounting consultancy | [`accounting`](accounting/) | [`questions.js`](accounting/questions.js) |
| Raw foods store | [`raw-foods`](raw-foods/) | [`questions.js`](raw-foods/questions.js) |
| Plot 13 Autos (car dealer) | [`plot-13-autos`](plot-13-autos/) | [`questions.js`](plot-13-autos/questions.js) |

`brief.js` and `brief.css` are shared. To add a client, copy a folder, change the wording in `index.html` and edit `questions.js`. Give it a new `id`. Keep the `business` and `email` questions, which name the email and set who a reply goes to.

Each question has a `name`, an `ask` (what the client reads) and a `short` (its label in the email). Optional: `hint`, `need` (must be answered), `long` (big text box), `pick` (choices) `one` (only one choice) and `files` (attachments, with the file types to accept).

## Where answers go

Answers go to [Netlify Forms](https://docs.netlify.com/manage/forms/setup/), as a form called `website-brief`. Its fields are listed in [`form.html`](form.html), which Netlify reads each time the site is published. Every client's brief uses the same form, so a new client needs no extra setup. In Netlify, form detection must be on, and the inbox must be added under Forms, Submission notifications.

To check sending, open a form with `?test` at the end of its address and press Send my answers. If it fails, the screen shows the reason.

Answers go first. Attached files follow in a second submission of up to 10 files and 7.5 MB, because Netlify refuses more than 8 MB. If the files fail, the page asks for them on WhatsApp.

**Netlify sends no email for a form it marks as spam, and the client still sees "Thank you".** If a client says they sent a brief and nothing came, look in the spam list under Forms.

Netlify keeps answers and files until someone deletes them there. Anyone who has a file's link may be able to open it. Save what you need, then delete the submission, within the times in the privacy notice.

[`google-apps-script/Code.gs`](google-apps-script/Code.gs) is an unused spare that emails from our own Google account. The version of `brief.js` that uses it is in commit `be053d3`.

Answers are never stored in this repository. The pages ask search engines not to list them, but anyone with the link can open them.

## Permission and privacy

The last step asks for two ticks: to use the answers, and to confirm the client may share the files. The form cannot be sent without them, and the email records the agreement with the date of the privacy notice. Unfinished answers stay on the client's device for 30 days or until they press Clear my answers. Ask only for what the website needs, and leave the phone number optional.
