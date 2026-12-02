import express from "express";
import { getOverview } from "../controllers/dashboardController.js";
import courseController from "../controllers/courseController.js";
import resultController from "../controllers/resultController.js";
import enquiryController from "../controllers/enquiryController.js";
import userController from "../controllers/userController.js";
import { requireAuth } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.use(requireAuth);

router.get("/dashboard", getOverview);

router.get("/courses", courseController.list);
router.post("/courses", courseController.create);
router.put("/courses/:id", courseController.update);
router.patch("/courses/:id", courseController.update);
router.delete("/courses/:id", courseController.remove);

router.get("/results", resultController.list);
router.post("/results", resultController.create);
router.put("/results/:id", resultController.update);
router.patch("/results/:id", resultController.update);
router.delete("/results/:id", resultController.remove);

router.get("/enquiries", enquiryController.list);
router.post("/enquiries", enquiryController.create);
router.put("/enquiries/:id", enquiryController.update);
router.patch("/enquiries/:id", enquiryController.update);
router.delete("/enquiries/:id", enquiryController.remove);

router.get("/users", userController.list);
router.post("/users", userController.create);
router.put("/users/:id", userController.update);
router.patch("/users/:id", userController.update);
router.delete("/users/:id", userController.remove);

export default router;
