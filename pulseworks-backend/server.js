import express from "express";
import cors from "cors";
const app = express();
const PORT = 5001;
app.use(cors({
    origin:"http://localhost:5173/",
    mrthods:["GET","POST","PUT","DELETE"],
    allowedHeaders:["Content-type"]
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// TEMPORARY TASK DATA
let tasks = [
    {
        id: 1,
        college: "SECE",
        title: "Learn React",
        status: "Pending"
    },
    {
        id: 2,
        college: "SECE",
        title: "Learn Express",
        status: "Completed"
    },
    {
        id: 3,
        college: "SECE",
        title: "Learn JavaScript",
        status: "Pending"
    }
];
//HOME ROUTE
app.get("/", (req, res) => {
    res.send("Good Morning to Everyone Hiii");
});
// GET - GET ALL TASKS
app.get("/api/tasks", (req, res) => {
    res.status(200).json(tasks);
});
// GET - GET TASK BY ID
app.get("/api/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find(task => task.id === id);
    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }
    res.status(200).json(task);
});
//POST - CREATE NEW TASK
app.post("/api/tasks", (req, res) => {
    console.log("Request Body:", req.body);
    const { title, college, status } = req.body || {};
    if (!title || typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
            message: "Valid task title is required"
        });
    }
    if (
        college !== undefined &&
        (typeof college !== "string" || !college.trim())
    ) {
        return res.status(400).json({
            message: "Valid college name is required"
        });
    }
    const newTask = {
        id: Date.now(),
        college: college ? college.trim() : "SECE",
        title: title.trim(),
        status: status || "Pending"
    };
    tasks.push(newTask);
    res.status(201).json({
        message: "Task created successfully",
        task: newTask
    });
});
//PUT - UPDATE EXISTING TASK
app.put("/api/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find(task => task.id === id);
    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }
    const { title, status, college } = req.body || {};
    if (title !== undefined) {
        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                message: "Valid task title is required"
            });
        }
        task.title = title.trim();
    }
    if (college !== undefined) {
        if (typeof college !== "string" || !college.trim()) {
            return res.status(400).json({
                message: "Valid college name is required"
            });
        }
        task.college = college.trim();
    }
    if (status !== undefined) {
        task.status = status;
    }
    res.status(200).json({
        message: "Task updated successfully",
        task: task
    });
});
//DELETE
//app.delete("/api/tasks/:id", (req, res) => {
    // const id = Number(req.params.id);
    // const taskIndex = tasks.findIndex(task => task.id === id);
    // if (taskIndex === -1) {
    //     return res.status(404).json({
    //         message: "Task not found"
    //     });
    // }
    // const deletedTask = tasks[taskIndex];
    // tasks.splice(taskIndex, 1);
    // res.status(200).json({
    //     message: "Task deleted successfully",
    //     task: deletedTask
    app.delete("/api/tasks/title/:title", (req, res) => {

    const title = req.params.title;

    const taskIndex = tasks.findIndex(
        task => task.title.toLowerCase() === title.toLowerCase()
    );

    if (taskIndex === -1) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    const deletedTask = tasks[taskIndex];

    tasks.splice(taskIndex, 1);

    res.status(200).json({
        message: "Task deleted successfully",
        task: deletedTask
    });
});
//  });
//});
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:5173/:${PORT}`);
});