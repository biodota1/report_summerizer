import { NextFunction, Request, Response } from "express";
import { ReportService } from "./report.service";
import { SubmitReportDTO } from "./report.types";
import { AuthenticatedRequest } from "../types/express";

const reportService = new ReportService();
export default {
  async submitReport(req: Request, res: Response, next: NextFunction) {
    const authReq = req as AuthenticatedRequest;
    const userId = authReq.user.id;
    try {
      const reportData: SubmitReportDTO = req.body;

      await reportService.createReport({
        ...reportData,
        submitted_by: userId,
      });

      res.status(201).json({ message: "Submit Successfully", status: "OK" });
    } catch (err: any) {
      next(err);
    }
  },
  async getAllUsers(_req: Request, res: Response, next: NextFunction) {
    try {
      const result = await reportService.getAllReports();
      res.status(200).json(result.rows);
    } catch (err: any) {
      next(err);
    }
  },
};
