import { Router } from "express";
import { deleteCity, fetchCities, insertBulkCities, insertCity } from "../controllers/city.controller.js";
const router = Router();
router.route("/insert-city").post(insertCity);
router.route("/insert-bulk-cities").post(insertBulkCities);
router.route("/show-all-cities").get(fetchCities);
router.route("/delete-city/:cityId").post(deleteCity);
export default router;