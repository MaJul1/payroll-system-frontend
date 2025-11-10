import type { SelectOption } from "../components/Select";

export function GenerateYearOption(earliestYear: number, oldestYear: number) {
  const yearOption : SelectOption[] = [];

  for(let i = oldestYear; i <= earliestYear; i++) {
    yearOption.push({value: i.toString(), label: i.toString() });
  };

  return yearOption;
}