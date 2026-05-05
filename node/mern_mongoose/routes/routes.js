const express = require("express");

const router = express.Router();

const studentModel = require("../models/Student");

router.get("/insert", async (req, res) =>{
    await studentModel.insertMany([
        { Name: "A", Roll_No: 1, WAD_Marks: 30, CC_Marks: 28, DSBDA_Marks: 35, CNS_Marks: 40, AI_marks: 32 },
        { Name: "B", Roll_No: 2, WAD_Marks: 20, CC_Marks: 25, DSBDA_Marks: 15, CNS_Marks: 30, AI_marks: 28 },
        { Name: "C", Roll_No: 3, WAD_Marks: 40, CC_Marks: 35, DSBDA_Marks: 45, CNS_Marks: 42, AI_marks: 38 }
    ]);
    res.send("data inserted");
});

router.get("/getAll", async (req, res)=>{
    const data = await studentModel.find({DSBDA_Marks : { $gt:20}},"Name");
    res.send(data);
})

module.exports = router;