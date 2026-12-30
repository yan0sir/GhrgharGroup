export type PolicySection = {
  title: string;
  paragraphs?: string[];
  list?: string[];
};

// Based on ghrghar.com/privacy-policy, updated for the forms on this site.
// TODO(client): legal review for UAE PDPL, UK GDPR and EU GDPR before launch.
export const policy: PolicySection[] = [
  {
    title: "Introduction",
    paragraphs: [
      "Ghrghar Group is committed to protecting your personal information and your right to privacy. This policy explains what we collect through this website, why we collect it and who we share it with.",
    ],
  },
  {
    title: "Information we collect",
    list: [
      "Information you give us: your name, email address, phone number, company and message when you contact us, and your CV when you apply for a role.",
      "Usage data: technical information sent by your browser, such as your IP address, browser type and version, the pages you visit, and the time and date of your visit.",
    ],
  },
  {
    title: "How we use your information",
    list: [
      "To answer your enquiry or consider your application.",
      "To provide and maintain our services, and support the people who use them.",
      "To tell you about changes to our services.",
      "To understand how the website is used, so we can improve it.",
      "To detect, prevent and fix technical issues.",
    ],
  },
  {
    title: "Sharing your information",
    paragraphs: [
      "We do not sell, rent or trade your personal information. We may share it with service providers who help us run this website and our services, and only so they can do that work.",
    ],
  },
  {
    title: "Your choices",
    paragraphs: [
      "You can ask us what personal information we hold about you, and ask us to correct or delete it. Use the contact page, or write to our Dubai head office.",
    ],
  },
];
