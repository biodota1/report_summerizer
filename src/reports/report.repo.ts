import pool from "../config/db";
import { ReportData } from "./report.types";

export class ReportRepository {
  async createReport(data: ReportData) {
    const result = await pool.query(
      "INSERT INTO reports (customer_name, account_name, service_type ,reason ,retention_strategy ,offer_made ,call_outcome ,supervisor_id ,team_id ,submitted_by) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING *",
      [
        data.customer_name,
        data.account_name,
        data.service_type,
        data.reason,
        data.retention_strategy,
        data.offer_made,
        data.call_outcome,
        data.supervisor_id,
        data.team_id,
        data.submitted_by,
      ],
    );
    return result.rows[0];
  }
  async getAllReport() {
    const result = await pool.query(
      "SELECT id, customer_name, account_name, service_type ,reason ,retention_strategy ,offer_made ,call_outcome ,supervisor_id ,team_id ,submitted_by ,submitted_at FROM reports",
    );
    return result;
  }
}
