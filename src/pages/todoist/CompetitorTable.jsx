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
  g: { label: 'Strong', color: 'bg-[#18cc39]' },
  y: { label: 'Okay', color: 'bg-[#ebdc13]' },
  r: { label: 'Weak', color: 'bg-[#f92424]' },
}
export default function CompetitorTable() {
  return (
    <div className="ml-auto max-w-[649px] rounded-3xl bg-mauve px-4 py-6 font-inter text-white sm:rounded-[47px] sm:px-10 sm:py-[30px]">
      <div
        role="region"
        aria-label="Competitor comparison"
        tabIndex={0}
        className="relative overflow-x-auto"
      >
        <table className="w-full min-w-[560px] border-collapse text-xs">
          <thead>
            <tr>
              <td />
              {tools.map((tool) => (
                <th key={tool} scope="col" className="px-2 pb-4 font-bold">
                  {tool}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row" className="h-[33px] pr-3 leading-tight text-left font-bold">
                  {row.label}
                  {row.note ? (
                    <span className="block text-[10px] font-normal">
                      {row.note}
                    </span>
                  ) : null}
                </th>
                {[...row.scores].map((score, i) => (
                  <td key={tools[i]} className="text-center">
                    <span
                      aria-hidden="true"
                      className={`inline-block size-[15px] rounded-full align-middle ${ratings[score].color}`}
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
  )
}
