import ThreeVulnerabilitiesInUniversity from './ThreeVulnerabilitiesInUniversity';
import ZeroClickAccountTakeover from './ZeroClickAccountTakeover';

export const writeups = [
  {
    path: '/write-up/zero-click-account-takeover',
    title: 'Zero-Click Account Takeover Through Profile Update Parameter Tampering',
    summary: 'How a profile update revealed a missing account ownership check on an insurance platform.',
    date: '2026-11',
    dateLabel: 'November 2026',
    Component: ZeroClickAccountTakeover,
  },
  {
    path: '/3-vulnerabilities-in-university',
    title: "Three Vulnerabilities in a University's Food Reservation System",
    summary: 'A case study in access control, business logic, and responsible disclosure.',
    date: '2026-06',
    dateLabel: 'June 2026',
    Component: ThreeVulnerabilitiesInUniversity,
  },
];
