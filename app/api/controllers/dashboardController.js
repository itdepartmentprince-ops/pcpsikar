import { getDashboardOverview } from "../models/dashboardModel.js";

export async function getOverview(req, res, next) {
  try {
    const data = await getDashboardOverview();
    return res.status(200).json({
      success: true,
      admin: req.adminUser,
      ...data,
    });
  } catch (err) {
    next(err);
  }
}
