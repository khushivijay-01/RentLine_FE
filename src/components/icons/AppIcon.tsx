import { FC } from 'react';

export type AppIconName =
  | 'dashboard'
  | 'building'
  | 'occupancy'
  | 'ledger'
  | 'complaints'
  | 'approvals'
  | 'users'
  | 'roles'
  | 'profile'
  | 'settings'
  | 'rent'
  | 'money'
  | 'flat'
  | 'floor'
  | 'number'
  | 'calendar'
  | 'clock'
  | 'tag'
  | 'percent'
  | 'list'
  | 'add'
  | 'info';

type AppIconProps = {
  name: AppIconName;
  size?: number;
  className?: string;
};

const paths: Record<AppIconName, string[]> = {
  dashboard: ['M3 10.5 12 3l9 7.5', 'M5 9v11h14V9', 'M9 20v-6h6v6'],
  building: ['M4 21V5l8-3 8 3v16', 'M9 21v-7h6v7', 'M8 7h1m6 0h1M8 10h1m6 0h1'],
  occupancy: ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8', 'M20 21v-2a4 4 0 0 0-3-3.87', 'M16 3.13a4 4 0 0 1 0 7.75'],
  ledger: ['M5 3h14v18H5z', 'M8 8h8M8 12h8M8 16h5'],
  complaints: ['M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 4a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z'],
  approvals: ['M22 11.1V12a10 10 0 1 1-5.9-9.1', 'm9 11 3 3L22 4'],
  users: ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8', 'M20 8v6m3-3h-6'],
  roles: ['M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z', 'm9 12 2 2 4-4'],
  profile: ['M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2', 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8'],
  settings: ['M4 7h10m4 0h2M4 17h2m4 0h10M14 4v6M8 14v6'],
  rent: ['M3 10.5 12 3l9 7.5', 'M5 9v11h14V9', 'M9 20v-6h6v6'],
  money: ['M4 6h16v12H4z', 'M8 12h.01M16 12h.01', 'M12 9v6', 'M9.5 10.5h3a1.5 1.5 0 0 1 0 3h-1'],
  flat: ['M3 10.5 12 3l9 7.5', 'M5 9v11h14V9', 'M9 20v-6h6v6'],
  floor: ['m3 8 9-5 9 5-9 5-9-5z', 'm3 12 9 5 9-5', 'm3 16 9 5 9-5'],
  number: ['M4 9h16M4 15h16M10 3 8 21M16 3l-2 18'],
  calendar: ['M4 5h16v16H4z', 'M8 3v4m8-4v4M4 10h16'],
  clock: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z', 'M12 6v6l4 2'],
  tag: ['m20.6 13.4-7.2 7.2a2 2 0 0 1-2.8 0l-8.2-8.2V3h9.4l8.8 8.8a1.1 1.1 0 0 1 0 1.6z', 'M7.5 7.5h.01'],
  percent: ['M19 5 5 19', 'M7 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4', 'M17 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4'],
  list: ['M9 6h12M9 12h12M9 18h12', 'M4 6h.01M4 12h.01M4 18h.01'],
  add: ['M12 5v14M5 12h14'],
  info: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z', 'M12 11v5', 'M12 8h.01'],
};

const AppIcon: FC<AppIconProps> = ({ name, size = 20, className }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {paths[name].map(path => <path key={path} d={path} />)}
  </svg>
);

export default AppIcon;
