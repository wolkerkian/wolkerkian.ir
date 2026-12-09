import { NavLink } from 'react-router-dom';

const links = [
  { label: 'Cyber Sec', href: '/cyber-security' },
  { label: 'Web Dev', href: '/web-development' },
  { label: 'Forex Bots', href: '/forex-automation' },
  { label: 'Experiences', href: '/experiences' },
];

export default function Navbar() {
  return (
    <nav
      aria-label="Portfolio"
      className="flex flex-wrap justify-center gap-x-4 gap-y-2 border-b border-gray-200/50 bg-white/95 px-3 py-2 text-sm font-medium backdrop-blur-md transition-colors sm:gap-x-9 md:text-base dark:border-gray-800/50 dark:bg-gray-950/95"
    >
      {links.map(({ label, href }) => (
        <NavLink
          key={href}
          to={href}
          className="whitespace-nowrap py-1 text-gray-700 hover:text-blue-700 aria-[current=page]:underline aria-[current=page]:underline-offset-4 dark:text-gray-300 dark:hover:text-blue-300"
        >
          {label}
        </NavLink>
      ))}
      <NavLink
        to="/write-up"
        className="whitespace-nowrap py-1 text-red-700 aria-[current=page]:underline aria-[current=page]:underline-offset-4 dark:text-red-300"
      >
        My Writeups <span aria-hidden="true">🔥</span>
      </NavLink>
    </nav>
  );
}
