import { Form } from "react-bootstrap";
import type { SelectOption } from "./type";

interface Props {
  options?: SelectOption[];
  onChange?: (e: string) => void;
  size?: "sm" | "lg";
  defaultLabel?: string;
  value?: string;
}

const Select = ({ options, onChange, size, defaultLabel, value }: Props) => {
  return (
    <>
      <Form.Select
        onChange={(e) => onChange?.(e.target.value)}
        size={size}
        value={value}
      >
        {defaultLabel != undefined && <option value="">{defaultLabel}</option>}
        {options?.map((item, idx) => (
          <option value={item.value} key={idx}>
            {item.label}
          </option>
        ))}
      </Form.Select>
    </>
  );
};

export default Select;
