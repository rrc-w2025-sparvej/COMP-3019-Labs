import { Router } from "express";
import { getAuth } from "@clerk/express";
import { employeeController } from "../controllers/employeeController.js";

const router = Router();

// Get all employees - public
router.get("/", employeeController.getEmployees);

// Get all departments - public
router.get("/departments", employeeController.getDepartments);

// Get employees by department - public
router.get(
  "/department/:departmentId",
  employeeController.getEmployeesByDepartment
);

// Create a new employee - authenticated users only
router.post(
  "/",
  (req, res, next) => {
    const { userId } = getAuth(req);

    if (!userId) {
      res.status(401).json({
        message: "You must be signed in to add an employee."
      });
      return;
    }

    next();
  },
  employeeController.createEmployee
);

export default router;