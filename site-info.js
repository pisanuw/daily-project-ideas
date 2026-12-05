// Contact, privacy and terms pages for HintWise Studio (build-studio.js,
// writeInfoPages). Each section's html is trusted markup written here, not
// data from elsewhere. Keep every statement true of the live apps: the facts
// come from claude-built-apps docs/platform.md (sign-in, LLM gateway, account
// deletion, first-party analytics) as of 5 December 2026. Change "updated"
// whenever the meaning of a page changes.

const CONTACT = 'builder@hintwise.org';
const mail = (subject) => `<a href="mailto:${CONTACT}?subject=${encodeURIComponent(subject)}">${CONTACT}</a>`;
const UPDATED = '5 December 2026';

const INFO_PAGES = [
  {
    key: 'contact',
    pathname: '/contact/',
    title: 'Contact',
    heading: 'Contact',
    lead: 'HintWise is run by Yusuf Pisan. Email is the way to reach us.',
    description: 'How to reach HintWise: email builder@hintwise.org about a project, a bug in one of the apps, or your data.',
    sections: [
      {
        heading: 'Email',
        html: `<p>${mail('Hello (via HintWise Studio)')}</p>
          <p>Every message is read by a person.</p>`,
      },
      {
        heading: 'Want something built?',
        html: `<p>Send a paragraph about the problem: who has it, what they do today, and what a good result would look like. Paid projects are welcome, and interesting ones may be done for free. ${mail('Project idea (via HintWise Studio)')}</p>`,
      },
      {
        heading: 'Something wrong with an app?',
        html: `<p>Name the app, say what you did and what happened, and include a screenshot if you can. ${mail('Problem report (via HintWise Studio)')}</p>`,
      },
      {
        heading: 'Your data',
        html: `<p>To see or delete what an app keeps about you, use "Delete my account" in the app if it has sign-in, or email us. The <a href="/privacy/">privacy policy</a> says what is kept.</p>`,
      },
      {
        heading: 'Who we are',
        html: `<p>Yusuf Pisan, Chief Education Officer, HintWise. Academic page: <a href="https://pisanorg.github.io/yusuf/">pisanorg.github.io/yusuf</a>.</p>`,
      },
    ],
  },
  {
    key: 'privacy',
    pathname: '/privacy/',
    title: 'Privacy policy',
    heading: 'Privacy policy',
    lead: 'What HintWise Studio and the HintWise apps at hintwise.org collect, why, and what you can do about it.',
    description: 'What HintWise Studio and the apps at hintwise.org collect: no cookies on this site, cookieless visit counts in the apps, and sign-in data only when you sign in.',
    updated: UPDATED,
    sections: [
      {
        heading: 'Who is responsible',
        html: `<p>HintWise, run by Yusuf Pisan. This policy covers this site (HintWise Studio) and the apps at <code>&lt;app&gt;.hintwise.org</code>. Questions: ${mail('Privacy (via HintWise Studio)')}.</p>`,
      },
      {
        heading: 'This site',
        html: `<ul>
            <li>No cookies, no analytics and no advertising.</li>
            <li>Your light or dark choice is kept in your own browser (local storage) and never sent to us.</li>
            <li>The site is hosted by Netlify, and Cloudflare answers for the hintwise.org address. Like any web host, they handle your IP address and browser details to deliver the pages and may keep them in their logs.</li>
          </ul>`,
      },
      {
        heading: 'Visit counts in the apps',
        html: `<p>The apps count visits with our own small script, not a third-party tracker. It sets no cookie and stores nothing in your browser. It sends the page path (never the query or anything after #), how long the page was visible, the site that linked to you, which outside links were clicked, and the first few script errors.</p>
          <p>To count a visitor once a day we keep a hash of a daily random value, the app, your IP address and your browser's user agent. The random value is deleted after its day, so one day's visits cannot be linked to another's, and the IP address itself is never stored. Nothing is sent when your browser asks not to be tracked (Global Privacy Control or Do Not Track).</p>`,
      },
      {
        heading: 'What you type into an app',
        html: `<p>Most apps run entirely in your browser: what you type or upload stays on your device. An app that sends your input to a server says so on screen.</p>`,
      },
      {
        heading: 'Signing in',
        html: `<p>Some apps let you sign in with Google or with a code sent by email, so they can keep your work. We then keep your email address (and, with Google, the name and picture Google shares) and what you save in that app. This is stored with Supabase, our database host. Sign-in codes and app emails are sent through Resend.</p>`,
      },
      {
        heading: 'AI features',
        html: `<ul>
            <li>If you use your own Anthropic API key, it stays in your browser and is sent only to Anthropic. Nothing reaches us.</li>
            <li>If you use our key, you must be signed in. Your request goes through our server to Anthropic, and we record how much each request used (tokens and cost) to keep within limits. Anthropic handles the request under its own terms.</li>
          </ul>`,
      },
      {
        heading: 'Payments',
        html: `<p>The few apps that take payments use Paddle, which handles your card details. We see whether you paid and for which plan, never your card number.</p>`,
      },
      {
        heading: 'Email to us',
        html: `<p>If you email us, we keep the message and your address to reply. We do not add you to a mailing list.</p>`,
      },
      {
        heading: 'Advertising',
        html: `<p>There are no ads on this site or the apps today. If that changes, this page will say so before the first ad appears, including which advertising partners may use cookies and how to opt out.</p>`,
      },
      {
        heading: 'Children',
        html: `<p>The apps are not meant for children under 13 to use on their own, and we do not knowingly collect personal information from them. If you think a child has signed in to one of the apps, email us and we will delete the account.</p>`,
      },
      {
        heading: 'Seeing and deleting your data',
        html: `<p>In an app with sign-in, "Delete my account" removes your account and what you saved in the HintWise apps that share our sign-in. A few older apps keep data elsewhere; for those, and for anything else, email us to ask what we hold about you, or to delete it. We do not sell personal information.</p>`,
      },
    ],
  },
  {
    key: 'terms',
    pathname: '/terms/',
    title: 'Terms of use',
    heading: 'Terms of use',
    lead: 'The short version: the apps are free to use, provided as they are, and are not professional advice.',
    description: 'Terms of use for HintWise Studio and the apps at hintwise.org: free tools, provided as they are, not legal, tax or financial advice.',
    updated: UPDATED,
    sections: [
      {
        heading: 'Using the apps',
        html: `<p>You may use the apps on this site and at hintwise.org for your own work, personal or commercial, at no charge unless an app says otherwise. Do not use them to break the law, to attack other sites, or to overload our servers.</p>`,
      },
      {
        heading: 'Not professional advice',
        html: `<p>Some apps deal with pay rules, tax receipts, import duties, accessibility or privacy. They help you check your own work; they are not legal, tax, financial or compliance advice. Check anything important with a qualified person.</p>`,
      },
      {
        heading: 'No warranty',
        html: `<p>The apps are provided as they are, without any warranty. They can have mistakes, change, or be taken down. To the extent the law allows, HintWise is not liable for losses from using them.</p>`,
      },
      {
        heading: 'Your content',
        html: `<p>What you put into an app stays yours. We use it only to run the app for you, as the <a href="/privacy/">privacy policy</a> describes.</p>`,
      },
      {
        heading: 'Source code',
        html: `<p>Many of the apps' source code is public on GitHub under its own licence; that licence applies to the code.</p>`,
      },
      {
        heading: 'Changes and contact',
        html: `<p>We may update these terms; the date below changes when we do. Questions: ${mail('Terms (via HintWise Studio)')}.</p>`,
      },
    ],
  },
];

module.exports = { INFO_PAGES };
