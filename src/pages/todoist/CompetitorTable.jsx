const tools = [
  'Click Up',
  'Google Tasks',
  'Notion',
  'Physical List',
  'Trello',
  'Todoist',
]
// One letter per tool, in the order above: g = strong, y = okay, r = weak.
const rows = [
  {
    label: 'Organization',
    note: '(Filtering/Color coordination)',
    scores: 'yygygg',
  },
  { label: 'Ease of use', scores: 'rgygyg' },
  { label: 'Notification system', scores: 'ygyyry' },
  {
    label: 'Specification',
    note: '(Deadlines + details abt task)',
    scores: 'gggygg',
  },
  { label: 'Calendar feature', scores: 'gygyyr' },
  { label: 'Collaboration options', scores: 'grgrgy' },
  { label: 'Goal tracking', scores: 'yrygyr' },
]
const ratings = {
  g: { label: 'strong', color: 'bg-[#18cc39]' },
  y: { label: 'okay', color: 'bg-[#ebdc13]' },
  r: { label: 'weak', color: 'bg-[#f92424]' },
}
export default function CompetitorTable() {
  return (
    <>
      <div className="rounded-3xl bg-aubergine-soft px-4 py-6 font-inter text-white sm:rounded-[68px] sm:px-10 sm:py-[42px] lg:pr-6 lg:pl-14">
        <div
          role="region"
          aria-label="Competitor comparison"
          tabIndex={0}
          className="relative overflow-x-auto"
        >
          <table className="w-full min-w-[680px] border-collapse text-base">
            <thead>
              <tr>
                <td />
                {tools.map((tool) => (
                  <th
                    key={tool}
                    scope="col"
                    className="px-2 pb-6 font-bold whitespace-nowrap"
                  >
                    {tool}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label}>
                  <th
                    scope="row"
                    className="h-[47px] pr-3 leading-tight text-left font-semibold"
                  >
                    {row.label}
                    {row.note ? (
                      <span className="block text-xs font-medium">
                        {row.note}
                      </span>
                    ) : null}
                  </th>
                  {[...row.scores].map((score, i) => (
                    <td key={tools[i]} className="text-center">
                      <span
                        aria-hidden="true"
                        className={`inline-block size-[22px] rounded-full align-middle ${ratings[score].color}`}
                      />
                      <span className="sr-only">{ratings[score].label}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-inter text-base font-bold">
        <p>key:</p>
        <ul className="flex gap-6">
          {Object.values(ratings).map((rating) => (
            <li key={rating.label} className="flex items-center gap-[11px]">
              <span
                aria-hidden="true"
                className={`size-[22px] rounded-full ${rating.color}`}
              />
              {rating.label}
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
