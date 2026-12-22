export const caseStudy = {
  path: "/work/rawr-gym",
  title: "RAWR Gym",
  seo: "RAWR Gym Website & Gym Management Software | KAIZEN Labs",
  description: "How KAIZEN Labs built a public website and staff software for RAWR Gym in Hyderabad, covering attendance, membership renewals and daily collections.",
  intro: "A visitor wants to know when to train. The person at reception needs to know who renewed, who checked in and how much came in today. We built two views of the same gym around those questions.",
  sections: [
    ["Planning a first visit", "RAWR Gym runs separate training sessions for men and women in Jahanuma, Hyderabad. We put the training windows, equipment photos, location and WhatsApp contact on the public site so a visitor can plan a trip from a phone."],
    ["Checking in at reception", "Staff use a separate sign-in to reach member records and attendance. The biometric device syncs check-ins with the system. When a member asks about a missed visit, staff can look up the attendance history."],
    ["Renewing a membership", "The front desk can check an existing plan, record a renewal and track the balance due. For members approaching expiry, staff can open a prepared WhatsApp message, review it and send it themselves."],
    ["Closing the day", "A sale and a payment can happen on different days. We separated payment history from membership dates so staff can review what they collected today, including payments against older invoices."],
  ],
};

export const rijal = {
  path: "/work/rijal-al-fajr",
  title: "Rijal al-Fajr",
  url: "https://rajialalfajar.vercel.app/",
  image: "/showcase/images/rijal-tracker.jpg",
  seo: "Rijal al-Fajr Prayer Tracker | KAIZEN Labs",
  description: "Explore KAIZEN Labs’ in-house prayer tracker for families sharing a phone. See local prayer times, separate household profiles and weekly Fajr goals.",
  intro: "How can a family share one phone and still keep a separate prayer record for each person? We built Rijal al-Fajr at KAIZEN Labs to make that daily routine easier.",
  sections: [
    ["One phone, separate records", "The first person sets up the household and adds family members by name. Each person can switch to their own profile before logging a prayer. Family members do not need separate email addresses."],
    ["A schedule for each city", "The app calculates the five daily prayer times for the selected city. People can choose the Hanafi or standard calculation for Asr and see how long remains until the next prayer."],
    ["One check-in across groups", "A person can belong to more than one group. Recording a prayer once updates the relevant groups, so there is no need to enter it again for family and friends."],
    ["Tracking a weekly goal", "A Fajr group can set a target of seven mornings. The group view shows each person’s progress toward that target alongside their current streak."],
  ],
};

export const studies = [caseStudy, rijal];

export const offerings = [
  {
    path: "/services/web-design", title: "Websites & portfolios",
    seo: "Website Design & Development in Hyderabad | KAIZEN Labs",
    description: "Custom business websites, landing pages and portfolios in Hyderabad. Review a working homepage preview before committing to a build.",
    intro: "Give a new visitor enough information to choose you. We build the page around the decision they need to make, from booking a visit to asking for a quote.",
    prompt: "Which question do customers ask you most often before they call?",
    sections: [
      ["A useful first screen", "We sketch the offer, the proof and the next step. For a local business, that might mean opening hours and a booking link. For a portfolio, it could be one finished project with a short explanation of your role."],
      ["A route from search to enquiry", "We give each important service its own heading, descriptive page title and shareable URL. Visitors can reach you by WhatsApp or a short form without searching for a phone number."],
      ["A launch you can check", "Review a mobile preview first. Before handover we check navigation, image loading, enquiry delivery and how the site reads without JavaScript."],
    ],
  },
  {
    path: "/services/management-systems", title: "Management systems",
    seo: "Business Management Software in Hyderabad | KAIZEN Labs",
    description: "Custom staff dashboards for bookings, attendance, invoices, dues and daily reports. See how KAIZEN Labs built a membership system for RAWR Gym.",
    intro: "We follow a day at your front desk and turn the work your team repeats into a shared system for records, payments and reporting.",
    prompt: "What does your team still reconcile by hand at the end of each day?",
    sections: [
      ["Map the daily routine", "Show us how staff find a customer, create a booking and record a payment. We map which fields each person needs and who should be able to change them."],
      ["Design for exceptions", "Partial payments, plan renewals and late attendance records are part of the design. We work through examples with staff before deciding what belongs in a daily report."],
      ["Prepare for handover", "The scope can include existing data imports, device connections and scheduled backups. We review access, recovery steps and routine tasks with the people who will use the system."],
    ],
  },
  {
    path: "/services/custom-software-ai", title: "Custom software & AI",
    seo: "Custom Software & AI Development in Hyderabad | KAIZEN Labs",
    description: "Build customer portals, SaaS products, API integrations and AI workflows with KAIZEN Labs. Start with a working preview of one task.",
    intro: "Bring us one slow handoff between people or tools. We prototype the smallest piece of software that makes the next step easier to complete.",
    prompt: "Where does someone copy information from one tool into another?",
    sections: [
      ["Trace the information", "For a customer portal, we identify who can see each record, where the data comes from and which system owns the final update. Then we build one complete path through the product."],
      ["Give AI a specific job", "An assistant might find a policy in approved documents or draft a reply for review. We define what it can read, what counts as a useful answer and when it should ask a person for help."],
      ["Test the difficult cases", "We try missing data, duplicate requests and unavailable integrations. The preview shows how staff can spot an error and recover without losing the original request."],
    ],
  },
  {
    path: "/services/brand-ui", title: "Brand & UI systems",
    seo: "Brand Identity & UI Design Systems | KAIZEN Labs Hyderabad",
    description: "Brand identities, reusable UI components and design guidelines for websites and software. See how KAIZEN Labs translates a visual identity into working screens.",
    intro: "A visitor should recognise the same business on a phone, a desktop dashboard and a receipt. We turn your visual identity into reusable parts for each screen.",
    prompt: "Which two screens feel like they belong to different companies?",
    sections: [
      ["Set the visual direction", "We start with the logo, colours and typography you already use. A sample screen helps you decide which details to keep and which ones make the interface harder to read."],
      ["Build the working parts", "We design buttons, navigation, forms and tables in their normal, empty and error states. A long name or a failed payment should still leave the next action clear."],
      ["Document the choices", "We organise spacing, type sizes and colour values into a shared reference. Your team can reuse the same components when adding a page or introducing a new feature."],
    ],
  },
  {
    path: "/services/online-stores", title: "Online stores",
    seo: "Ecommerce Website Development in Hyderabad | KAIZEN Labs",
    description: "Plan an online store with product pages, checkout, payment integrations and order tracking. Start with one product and a mobile shopping preview.",
    intro: "Start with one product and follow it from a customer’s first tap to the moment your team fulfils the order.",
    prompt: "What does a shopper need to know before choosing a size, variant or delivery option?",
    sections: [
      ["Make products easy to compare", "We organise categories, product photos, prices and available options around how your customers shop. A sample product page shows how variants and unavailable items will look on mobile."],
      ["Choose the checkout flow", "Some sellers confirm orders on WhatsApp. Others need an online cart, a payment provider and delivery details. We agree on the right flow and what the shopper sees if payment fails."],
      ["Follow the order", "We define how staff receive new orders, update fulfilment status and handle cancellations. Before launch we walk through a test order from both sides of the counter."],
    ],
  },
];
