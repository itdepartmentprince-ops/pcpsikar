import * as enquiryModel from "../models/enquiryModel.js";
import { createCrudController } from "./crudControllerFactory.js";

export default createCrudController({
  resourceName: "Enquiry",
  listFn: enquiryModel.listEnquiries,
  createFn: enquiryModel.createEnquiry,
  updateFn: enquiryModel.updateEnquiry,
  deleteFn: enquiryModel.deleteEnquiry,
  requiredFields: ["student_name", "phone", "course_interest"],
  buildFilters: (q) => ({
    status: q.status || "all",
    search: q.search || "",
  }),
});
