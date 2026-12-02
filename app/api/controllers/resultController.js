import * as resultModel from "../models/resultModel.js";
import { createCrudController } from "./crudControllerFactory.js";

export default createCrudController({
  resourceName: "Result",
  listFn: resultModel.listResults,
  createFn: resultModel.createResult,
  updateFn: resultModel.updateResult,
  deleteFn: resultModel.deleteResult,
  requiredFields: ["student_name", "exam_name", "exam_year", "rank_label", "score_or_percentile"],
  buildFilters: (q) => ({
    stream: q.stream || "all",
    year: q.year || "all",
  }),
});
