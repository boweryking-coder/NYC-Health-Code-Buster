
export enum Severity {
  High = 'High',
  Medium = 'Medium',
  Low = 'Low',
}

export interface Violation {
  violation: string;
  description: string;
  severity: Severity;
  remedy: string;
}
