import express from "express";
import dotenv from "dotenv";
const app = express();
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
dotenv.config();
import systemRoutes from "./src/routes/genericRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";
import cityRoutes from "./src/routes/cityRoutes.js";
import employeeRoutes from "./src/routes/employeeRoutes.js";
import departmentRoutes from "./src/routes/departmentRoutes.js";
import rbacRoutes from "./src/routes/permissionsRoutes.js";
import connectDB from "./src/config/dbConfig.js";
connectDB();
const port = process.env.PORT;
app.use("/app", systemRoutes);
app.use("/app/users", userRoutes);
app.use("/app/city", cityRoutes);
app.use("/app/employees", employeeRoutes);
app.use("/app/department", departmentRoutes);
app.use("/app/access-control", rbacRoutes);

app.listen(port, () => {
    console.log(`Server is up on port ${port}`);
});

/* 
MONGO DB CONCEPTS LIST SO FAR
- CONNECTION (CONFIG & LOCAL + REMOTE)
- WRITING A MODEL, USING SCHEMA
- USING CONSTRAINTS, VALIDATIONS, APPLYING LIMITS
- WRITING PRE HOOKS
- EXPORTING THAT MODEL WITH A NAME AND SCHEMA
- CREATING USER
- UPDATING USER
- SHOWING USER
- DELETING USER
*/

/* 
MONGO DB CONCEPTS LIST TO BE DONE YET
- INSTANCE METHODS  (done)
- FOREIGN RELATIONS IMPLEMENTATIONS (done)
- JOINS EQUIVALENT (done populate() method)
- PAGINATION (done)
- AGGREGATION PIPELINE UNDERSTANDING (did via AI, tutorial)
*/