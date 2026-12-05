import { Router } from "express";
import { getAuth } from "@clerk/express";
import { organizationController } from "../controllers/organizationController.js";

const router = Router();

// Get all organization members - public
router.get("/", organizationController.getAll);

// Add a new organization member - authenticated users only
router.post(
  "/",
  (req, res, next) => {
    const { userId } = getAuth(req);

    if (!userId) {
      res.status(401).json({
        message: "You must be signed in to add an organization member."
      });
      return;
    }

    next();
  },
  organizationController.create
);

export default router;