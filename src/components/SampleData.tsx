import type { Record } from "./Record/types";

export const RecordData: Record = {
  id: "rec-001",
  name: "October 2025 Payroll",
  startDate: new Date("2025-10-01"),
  endDate: new Date("2025-10-31"),
  createdDate: new Date("2025-10-26"),
  status: "pending",
  records: [
    {
      id: "emp-rec-001",
      employeeId: "E-1001",
      employeeFirstName: "John",
      employeeLastName: "Doe",
      hourlyRate: 80,
      hoursGarnered: 160,
      hoursOvertime: 6,
      bonus: [
        {
          id: '1',
          name: 'Clothing',
          amount: 200,
          type: 'bonus',
          basePayPercentage: 0
        }
      ],
      deductions: [
        {
          id: '2',
          name: 'SSS',
          amount: 250,
          type: 'deduction',
          basePayPercentage: 0
        }
      ]
    },
    {
      id: "emp-rec-002",
      employeeId: "E-1002",
      employeeFirstName: "Jane",
      employeeLastName: "Smith",
      hourlyRate: 90,
      hoursGarnered: 168,
      hoursOvertime: 4,
      bonus: [
        {
          id: '3',
          name: 'Clothing',
          amount: 200,
          type: 'bonus',
          basePayPercentage: 0
        }
      ],
      deductions: [
        {
          id: '4',
          name: 'SSS',
          amount: 250,
          type: 'deduction',
          basePayPercentage: 0
        }
      ]
    },
    {
      id: "emp-rec-003",
      employeeId: "E-1003",
      employeeFirstName: "Carlos",
      employeeLastName: "Reyes",
      hourlyRate: 100,
      hoursGarnered: 100,
      hoursOvertime: 10,
      bonus: [
        {
          id: '5',
          name: 'Clothing',
          amount: 200,
          type: 'bonus',
          basePayPercentage: 0
        }
      ],
      deductions: [
        {
          id: '6',
          name: 'SSS',
          amount: 250,
          type: 'deduction',
          basePayPercentage: 0
        }
      ]
    }
  ]
};