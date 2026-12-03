const PAGE_TITLES: [string, string][] = [
  ['/customer/apply', 'New application'],
  ['/customer/update', 'Update license'],
  ['/customer/cancel', 'Cancel license'],
  ['/customer/renew', 'Renew license'],
  ['/customer', 'Overview'],
  ['/reviewer', 'Review queue'],
  ['/approver', 'Approvals'],
  ['/admin', 'Administration']
];

export function pageTitleFor(pathname: string) {
  return PAGE_TITLES.find(([prefix]) => pathname.startsWith(prefix))?.[1] ?? 'Dashboard';
}
