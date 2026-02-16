export type SubmitReportDTO = {
  customer_name: string;
  account_name: string;
  service_type: string;
  reason: string;
  retention_strategy: string;
  offer_made: string;
  call_outcome: string;
  supervisor_id: string;
  team_id: string;
};

export type ReportData = {
  customer_name: string;
  account_name: string;
  service_type: string;
  reason: string;
  retention_strategy: string;
  offer_made: string;
  call_outcome: string;
  supervisor_id: string;
  team_id: string;
  submitted_by: string;
};
