import * as courseModel from "../models/courseModel.js";
import { createCrudController } from "./crudControllerFactory.js";

export default createCrudController({
  resourceName: "Course",
  listFn: courseModel.listCourses,
  createFn: courseModel.createCourse,
  updateFn: courseModel.updateCourse,
  deleteFn: courseModel.deleteCourse,
  requiredFields: ["title", "target_exam", "duration", "fee_summary"],
  buildFilters: (q) => ({
    search: q.search || "",
    category: q.category || "all",
  }),
});
