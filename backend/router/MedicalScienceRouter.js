import express from "express";
import {
  createMedical,
  getAllMedical,
  getMedicalById,
  updateMedical,
  deleteMedical,
} from "../Controller/MedicalScienceController.js";

import  upload  from "../Middleware/upload.js";

const router = express.Router();

router.post(
  "/",
  upload.fields([
    { name: "iconImage", maxCount: 1 },
    { name: "bannerImage", maxCount: 1 },
  ]),
  createMedical
);

router.get("/", getAllMedical);
router.get("/:id", getMedicalById);

router.put(
  "/:id",
  upload.fields([
    { name: "iconImage", maxCount: 1 },
    { name: "bannerImage", maxCount: 1 },
  ]),
  updateMedical
);

router.delete("/:id", deleteMedical);

export default router;
