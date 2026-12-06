// Contact, privacy, terms and about pages for HintWise Studio (build-studio.js,
// infoPages and writeInfoPages; the about page is aboutInfo, below). Each section's html is trusted markup written here, not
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
    description: 'What HintWise Studio and the apps at hintwise.org collect and why: visit counts without cookies, sign-in data, what a few apps keep on their servers, and the services we use.',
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
        html: `<p>The apps count visits with our own small script, not a third-party tracker. It sets no cookie and stores nothing in your browser. It sends the page path (never the query or anything after #), how long the page was visible, the site that linked to you, which outside links were clicked, which features of the app you used (never what you type), whether you are on a phone, tablet or computer, and the first few script errors.</p>
          <p>To count a visitor once a day we keep a hash of a daily random value, the app, your IP address and your browser's user agent. The random value is deleted after its day, so one day's visits cannot be linked to another's, and the IP address itself is never stored. Nothing is sent when your browser asks not to be tracked (Global Privacy Control or Do Not Track).</p>`,
      },
      {
        heading: 'What you type into an app',
        html: `<p>Most apps run entirely in your browser, and what you type or upload stays on your device. Some apps need a server: for example, to check a web address you give them, to keep a game's score, or to run a conversation. Those apps send what you give them to that server.</p>
          <p>A few apps keep what you send on their own server. YPai keeps your conversations on its server (hosted by Render), with a nightly backup to a private GitHub repository, and emails finished conversations to its reviewers through Resend. Where an app has its own privacy note, that note gives the details for that app.</p>`,
      },
      {
        heading: 'Cookies and browser storage in the apps',
        html: `<p>Many apps keep your settings, progress or drafts in your browser's local storage, on your device. Signing in keeps you signed in and keeps a random browser id. Most apps with an AI feature keep your own API key in your browser if you give one. A few apps use cookies: Streak keeps your game and an anonymous player id in a cookie for up to 30 days, and UpvoteMe keeps an anonymous voter id in a cookie for a year so that each person votes once on each comment. None of these is used for advertising or to follow you across other sites.</p>`,
      },
      {
        heading: 'Signing in',
        html: `<p>Some apps let you sign in with Google or with a code sent by email, so they can keep your work. We then keep your email address (and, with Google, the name and picture Google shares) and what you save in that app. This is stored with Supabase, our database host. Sign-in codes and app emails are sent through Resend, and a Cloudflare Turnstile check may appear to stop automated sign-ups. We log each sign-in request with the email address, IP address and browser id replaced by keyed hashes, and keep those logs for 30 days.</p>`,
      },
      {
        heading: 'AI features',
        html: `<ul>
            <li>In most apps, your own Anthropic API key stays in your browser and is sent only to Anthropic; nothing reaches us. Two apps send it to their own server, which keeps it in memory only and never saves it: YPai, which stops using it after 12 hours, and udebt, which uses it only for a repository analysis you ask for.</li>
            <li>If you use our key, your request goes through our server to Anthropic, and we record how much each request used (tokens and cost) to keep within limits. In most apps you must be signed in for this; a few allow it without signing in. Anthropic handles the request under its own terms.</li>
          </ul>`,
      },
      {
        heading: 'Payments',
        html: `<p>The few apps that take payments use Paddle, which handles your card details. We see whether you paid and what you bought, never your card number.</p>`,
      },
      {
        heading: 'Services we use',
        html: `<ul>
            <li>Netlify and Render: hosting the site, the apps and their servers.</li>
            <li>Cloudflare: the hintwise.org address, and the Turnstile check at sign-in.</li>
            <li>Supabase: sign-in and the apps' database.</li>
            <li>Resend: sign-in codes and app emails.</li>
            <li>Anthropic: the AI features.</li>
            <li>Paddle: payments in the apps that take them.</li>
            <li>Google: Google sign-in, and web fonts that some apps load from Google's servers.</li>
            <li>GitHub: the source code, and YPai's backups.</li>
          </ul>`,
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
        html: `<p>In an app with sign-in, "Delete my account" removes your account and what you saved in the HintWise apps that share our sign-in. It does not reach backups already made or emails already sent; email us about those. A few older apps keep data elsewhere; for those, and for anything else, email us to ask what we hold about you, or to delete it. We do not sell personal information.</p>`,
      },
    ],
  },
  {
    key: 'terms',
    pathname: '/terms/',
    title: 'Terms of use',
    heading: 'Terms of use',
    lead: 'The short version: most apps are free to use, all are provided as they are, and none is professional advice.',
    description: 'Terms of use for HintWise Studio and the apps at hintwise.org: mostly free tools, provided as they are, not legal, tax or financial advice.',
    updated: UPDATED,
    sections: [
      {
        heading: 'Using the apps',
        html: `<p>You may use the apps on this site and at hintwise.org for your own work, personal or commercial, at no charge, except where an app offers paid credits or plans and says so. Do not use them to break the law, to attack other sites, or to overload our servers.</p>`,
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
        html: `<p>What you put into an app stays yours. We use it to run the app for you and as the <a href="/privacy/">privacy policy</a> describes (for example, backups, and the conversation reviews one app does).</p>`,
      },
      {
        heading: 'Source code',
        html: `<p>The source code of many of the apps is public on GitHub, under the licence named there.</p>`,
      },
      {
        heading: 'Changes and contact',
        html: `<p>We may update these terms; the date below changes when we do. Questions: ${mail('Terms (via HintWise Studio)')}.</p>`,
      },
    ],
  },
];

// The About page (AdSense readiness plan, step 3). Text by PManager in the
// owner's voice on the owner's "Write the About text and send it to AdSense
// session" (6 Dec 2026); source: pisan-labs/hintwise-workflow
// projects/adsense-readiness/ABOUT.md, kept word for word. The app count comes
// from the build (apps.length), as on the home page.
function aboutInfo(appCount) {
  return {
    key: 'about',
    pathname: '/about/',
    title: 'About HintWise: Yusuf Pisan and how the apps are made',
    crumb: 'About',
    heading: 'About HintWise',
    lead: `I'm Yusuf Pisan, and HintWise is where the software I build with Claude ends up. There are ${appCount} apps here so far, for small businesses, startups, educators and people learning to program.`,
    description: 'HintWise is where Yusuf Pisan, a Teaching Professor at UW Bothell, puts the small apps he builds with Claude: who he is, how the apps are made, and how to get in touch.',
    sections: [
      {
        heading: 'Who I am',
        html: `<p>I teach computer science. Since 2017 I have been a Teaching Professor in Computing &amp; Software Systems at the University of Washington Bothell, where my current courses are data structures, AI, game development and operating systems. Before Seattle I spent 20 years in Sydney at UTS, where I founded the UTS Games Studio and the Australasian Conference on Interactive Entertainment. I received the UWB Distinguished Teaching Award in 2023.</p>
          <p>My PhD (Northwestern, 1998) was in AI, the old-school kind: qualitative reasoning and diagrammatic problem-solving. I built a system that solved 150 problems from a university-level thermodynamics textbook. Today's AI holds a conversation and writes production code. I started building with it in March 2026 and haven't stopped. I write about what works, and what doesn't, on my Substack, Education2AI.</p>`,
      },
      {
        heading: 'Why HintWise',
        html: `<p>Plenty of people have a problem that a small, focused app would fix, and nobody to write it. A small Australian charity needs numbered donation receipts with the right tax wording. A Shopify shop wants to know when its download emails start landing in spam, before a customer does. A teacher wants an AI tutor that asks questions instead of handing over the homework. None of these is big enough to hire a development team for. Each is the right size for a small app, working in days.</p>
          <p>The tutor is mine. My data structures students use Digital Student Assistant now. The spam checker, Delivery Canary, started as one of the ideas described below.</p>`,
      },
      {
        heading: 'How the apps are made',
        html: `<p>Claude writes the code. I pick the problems, set the bar and decide what goes live. Before a change is released, a separate Claude session reviews it against a written plan, and the app has to pass its automated tests.</p>
          <p>Each app does one small job. If it does that job badly, I want to hear about it.</p>
          <p>The Ideas pages work differently. Every morning at 5 am a routine reads public forums and the web and writes up problems that software might solve. Claude writes those pages, and I don't edit them. Most of these ideas will never be built. A few have become apps on this site.</p>`,
      },
      {
        heading: 'Get in touch',
        html: `<p>If you have a problem that might suit a small app, email ${mail('Project idea (via HintWise Studio)')} with a paragraph: who is stuck, what they do today and what it costs them. I'll tell you honestly whether software is the right answer. Paid projects welcome, interesting ones may be done for free :-)</p>`,
      },
      {
        html: `<p>Links: <a href="https://pisanorg.github.io/yusuf/">Academic page</a> · <a href="https://education2ai.substack.com">Education2AI on Substack</a> · <a href="/apps/">All apps</a></p>`,
      },
    ],
  };
}

module.exports = { INFO_PAGES, aboutInfo };
