const tools = [
  'ClickUp',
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
    note: '(Deadlines + details about task)',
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
      <div className="rounded-xl bg-aubergine-soft px-4 pt-[29px] pb-7 font-azeret text-white sm:px-6">
        <div
          role="region"
          aria-label="Competitor comparison"
          tabIndex={0}
          className="relative overflow-x-auto"
        >
          <table className="w-full min-w-[815px] border-collapse text-sm leading-5">
            <thead>
              <tr>
                <td />
                {tools.map((tool) => (
                  <th
                    key={tool}
                    scope="col"
                    className="h-[51px] px-2.5 pb-1 font-bold whitespace-nowrap last:pr-0"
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
                    className="h-[47px] pr-2.5 text-left font-bold whitespace-nowrap"
                  >
                    {row.label}
                    {row.note ? (
                      <span className="-mb-3.5 block text-[11px] leading-[14px] font-normal">
                        {row.note}
                      </span>
                    ) : null}
                  </th>
                  {[...row.scores].map((score, i) => (
                    <td key={tools[i]} className="px-2.5 text-center last:pr-0">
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
      <div className="mt-[22px] flex flex-wrap items-center justify-center gap-[11px] font-azeret text-sm leading-5 font-bold">
        <p>key:</p>
        <ul className="flex gap-[11px]">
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
