import MultiSelectDropdown from "../../components/MultiSelectDropdown";
import type { SelectOption } from "../../components/type";
import type { Adjustment } from "../../types/adjustment/adjustment";

interface Props {
  adjustments: Adjustment[];
  values: string[];
  handleItemClickedAdjustment: (e: string) => void
  disable?: boolean;
}

const AdjustmentDropdowns = ({ adjustments, values, handleItemClickedAdjustment, disable}: Props) => {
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
    <div className="d-flex gap-1">
      <MultiSelectDropdown
        buttonLabel={"Set Additionals"}
        options={additionalsOption}
        values={values}
        onItemClicked={handleItemClickedAdjustment}
        disable={disable}
      ></MultiSelectDropdown>
      <MultiSelectDropdown
        buttonLabel={"Set Deductions"}
        options={deductionOptions}
        values={values}
        onItemClicked={handleItemClickedAdjustment}
        disable={disable}
      ></MultiSelectDropdown>
    </div>
  );
};

export default AdjustmentDropdowns;
