import * as yup from "yup";
import type { Record } from "../../types/record/record";

const FormSchema = yup.object({
  employeeId: yup
    .string()
    .min(3, "Minimum of 3 characters required.")
    .required("Employee Id is required."),
  employeeFullName: yup
    .string()
    .min(5, "Minimum of 5 characters required.")
    .required("Employee name is required."),
  hoursGarnered: yup.number().positive("Should be positive number.").required(),
  overtime: yup.number().positive("Should be positive number.").required(),
  late: yup.number().positive("Should be positive number.").required(),
  hourlyRate: yup.number().positive("Should be positive number.").required(),
});

interface FormValues {
  employeeId: string;
  employeeFullName: string;
  hoursGarnered: number;
  overtime: number;
  late: number;
  hourlyRate: number;
  adjustmentsId: string[];
}

interface Props {
  onSave: (e: FormValues) => void;
  onCancel: () => void;
  value?: Record
}

const RecordForm = () => {
  return <div>RecordForm</div>;
};

export default RecordForm;
