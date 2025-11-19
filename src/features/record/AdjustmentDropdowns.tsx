import MultiSelectDropdown from "../../components/MultiSelectDropdown";
import type { SelectOption } from "../../components/type";
import type { Adjustment } from "../../types/adjustment/adjustment";

interface Props {
  adjustments: Adjustment[];
  values: string[];
  handleItemClickedAdjustment: (e: string) => void
}

const AdjustmentDropdowns = ({ adjustments, values, handleItemClickedAdjustment}: Props) => {
  const additionalsOption: SelectOption[] =
    adjustments
      ?.filter((e) => e.type === "additional")
      .map((e) => ({
        value: e.id,
        label: e.name,
      })) ?? [];

  const deductionOptions: SelectOption[] =
    adjustments
      ?.filter((e) => e.type === "deduction")
      .map((e) => ({
        value: e.id,
        label: e.name,
      })) ?? [];


  return (
    <div className="d-flex gap-3">
      <MultiSelectDropdown
        buttonLabel={"Set Additionals"}
        options={additionalsOption}
        values={values}
        onItemClicked={handleItemClickedAdjustment}
      ></MultiSelectDropdown>
      <MultiSelectDropdown
        buttonLabel={"Set Deductions"}
        options={deductionOptions}
        values={values}
        onItemClicked={handleItemClickedAdjustment}
      ></MultiSelectDropdown>
    </div>
  );
};

export default AdjustmentDropdowns;
