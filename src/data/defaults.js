// Companies data
export const companies = [
  {
    id: 'vikas',
    shortName: 'VFW',
    name: 'Vikas Fabrication Works',
    address: 'Gala No. A3, MIDC Balaji Industrial Park Taloja, 410208 Panvel, Navi Mumbai',
    gst: '27AGBPY8941P2ZC',
    phone: '9769339318 | 9653267640',
    email: 'vikasfabricationworks68@gmail.com',
    logo: '/logo.jpg'
  },
  {
    id: 'rudvik',
    shortName: 'RE',
    name: 'Rudvik Enterprises',
    address: 'Gala No. A3, MIDC Balaji Industrial Park Taloja, 410208 Panvel, Navi Mumbai',
    gst: '27APWPY6970Q1Z6',
    phone: '7977992496',
    email: 'rudvikent@amail.com',
    logo: '/logo-rudvik.jpg'
  }
];

// Default company (first in list)
export const defaultCompanyId = 'vikas';

// Default notes (empty, user adds as needed)
export const defaultNotes = [];

// Default terms & conditions that auto-fill
export const defaultTerms = [
  "GST extra as applicable.",
  "Quotation valid for 7 days from the date.",
  "Work will commence upon receipt of all required materials."
];

// Available units for work items
export const units = [
  "sq.ft",
  "sq.mtr",
  "running meter",
  "running foot",
  "nos",
  "per kg",
  "job"
];
