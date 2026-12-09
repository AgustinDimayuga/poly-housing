export type Term = {
  value: string;
  label: string;
  start: string;
  end: string;
};

// Semester windows: [startMonth, startDay, endMonth, endDay].
const SEMESTERS: [string, number, number, number, number][] = [
  ["Spring", 1, 5, 5, 15],
  ["Summer", 5, 15, 8, 15],
  ["Fall", 8, 15, 12, 20]
];

const pad = (n: number) => String(n).padStart(2, "0");

export const TERM_COUNT = 4;

export function upcomingTerms(
  count: number = TERM_COUNT,
  today: Date = new Date()
): Term[] {
  const month = today.getMonth() + 1;
  const day = today.getDate();

  let startIndex = SEMESTERS.findIndex(([, sm, sd, em, ed]) => {
    const afterStart = month > sm || (month === sm && day >= sd);
    const beforeEnd = month < em || (month === em && day <= ed);
    return afterStart && beforeEnd;
  });
  if (startIndex === -1) startIndex = 0;

  const terms: Term[] = [];
  let year = today.getFullYear();
  let index = startIndex;
  for (let i = 0; i < count; i++) {
    const [name, sm, sd, em, ed] = SEMESTERS[index];
    terms.push({
      value: `${name.toLowerCase()}-${year}`,
      label: `${name} ${year}`,
      start: `${year}-${pad(sm)}-${pad(sd)}`,
      end: `${year}-${pad(em)}-${pad(ed)}`
    });
    index++;
    if (index >= SEMESTERS.length) {
      index = 0;
      year++;
    }
  }
  return terms;
}

export function findTerm(value: string | undefined): Term | undefined {
  if (!value) return undefined;
  return upcomingTerms().find((term) => term.value === value);
}
