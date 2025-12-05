import type { FirestoreTimestamp } from "./firestoreTimestamp";

export interface Attendance {
  id: string;                    
  employeeId: string;           
  date: FirestoreTimestamp;      
  createdAt: FirestoreTimestamp; 
  dayType: string;             
  hoursWorked: number;          
  lateMinutes: number;           
  overtimeHours: number;       
  remarks: string;               
  status: string;               
  timeIn: string;                
  timeOut: string;              
}