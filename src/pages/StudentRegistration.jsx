import { Paper, Typography, Divider, Box, Button } from "@mui/material";
import StudentForm from "../component/StudentForm";
import StudentTable from "../component/StudentTable";
import { useState } from "react";
import { addStudent } from "../api/studentApi";

export default function StudentRegistration() {
  const [students, setStudents] = useState([]);

  const handleSubmit = async () => {
  try {
    for (const student of students) {
      await addStudent(student);
    }

    alert("Students saved successfully");

    setStudents([]); 
  } catch (error) {
    console.error(error);
    alert("Error saving students");
  }
};


  return (
    <Paper sx={{ p: 5, m: 5, borderRadius: 5 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Student Registration
      </Typography>

      <StudentForm students={students} setStudents={setStudents} />

      <Divider sx={{ my: 3 }} />

      <StudentTable students={students} />

      <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3 }}>
        <Button variant="contained" onClick={handleSubmit}>Submit</Button>
      </Box>
    </Paper>
  );
}
