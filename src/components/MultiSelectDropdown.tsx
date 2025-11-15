import { Dropdown, Form } from "react-bootstrap";
import type { SelectOption } from "./type";

interface Props {
  buttonLabel: string;
  options: SelectOption[];
  values: string[];
  onItemClicked: (e: string) => void;
}

const MultiSelectDropdown = ({
  buttonLabel,
  options,
  values,
  onItemClicked,
}: Props) => {
  return (
    <>
      <Dropdown autoClose={"outside"}>
        <Dropdown.Toggle variant="primary" id="dropdown-basic">
          {buttonLabel}
        </Dropdown.Toggle>

        <Dropdown.Menu>
          {options.map((option) => (
            <Dropdown.Item
              key={option.value}
              onClick={() => onItemClicked(option.value)}
            >
              <Form.Check
                type="checkbox"
                label={option.label}
                checked={values.includes(option.value)}
                readOnly
              ></Form.Check>
            </Dropdown.Item>
          ))}
        </Dropdown.Menu>
      </Dropdown>
    </>
  );
};

export default MultiSelectDropdown;
