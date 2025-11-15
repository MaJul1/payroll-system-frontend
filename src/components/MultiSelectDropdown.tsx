import { Dropdown, Form } from "react-bootstrap";
import type { SelectOption } from "./type";

interface Props {
  buttonLabel: string;
  options: SelectOption[];
  values: string[];
  onItemClicked: (e: string) => void; 
}

const MultiSelectDropdown = ({ buttonLabel, options, values, onItemClicked}: Props) => {
  return (
    <>
      <Dropdown autoClose={"outside"}>
        <Dropdown.Toggle variant="primary" id="dropdown-basic">
          {buttonLabel}
        </Dropdown.Toggle>

        <Dropdown.Menu>
          {options.map((option) => (
              <Dropdown.Item key={option.value} onClick={() => onItemClicked(option.value)}>
                {values.includes(option.value) ? (
                  <Form.Check
                    type="checkbox"
                    label={option.label}
                    checked
                  ></Form.Check>
                ) : (
                  <Form.Check type="checkbox" label={option.label}></Form.Check>
                )}
              </Dropdown.Item>
          ))}
          <Dropdown.Item>
            <Form.Check type="checkbox" id="18958" label="SSS" />
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </>
  );
};

export default MultiSelectDropdown;
