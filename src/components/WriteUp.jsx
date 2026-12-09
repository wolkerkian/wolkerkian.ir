import { Link } from 'react-router-dom';
import { writeups } from './writeups/writeups';

export default function WriteUp() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      {/* Page Header */}
      <div className="py-12 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-4">
            My Writeups
          </h1>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-6 pb-24">
        <ul className="mt-12 space-y-6">
          {writeups.map(({ path, title, summary, date, dateLabel }) => (
            <li key={path}>
              <Link
                to={path}
                className="block rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition hover:border-blue-500/40 hover:shadow-xl sm:p-8 dark:border-gray-800 dark:bg-gray-900"
              >
                <h2 className="mb-2 text-2xl font-semibold text-blue-700 dark:text-blue-300">
                  {title}
                </h2>
                <p className="text-gray-600 dark:text-gray-400">{summary}</p>
                {date && (
                  <time dateTime={date} className="mt-4 block text-sm text-gray-600 dark:text-gray-400">
                    {dateLabel}
                  </time>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
