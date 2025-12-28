import { Paper, Typography, Box, TextField, Button } from "@mui/material";
import { useState } from "react";
import StudentTable from "../component/StudentTable";
import { getStudentByTelephone } from "../api/studentApi";

export default function StudentList() {
  const [telephone, setTelephone] = useState("");
  const [students, setStudents] = useState([]);

  const handleSearch = async () => {
    try {
    if (!telephone) {
      alert("Enter telephone number");
      setStudents(res.data);
      return;
    }

 
      const res = await getStudentByTelephone(telephone);
      setStudents([res.data]);
   } catch (error) {
      setStudents([]);
      alert("Student not found");
    }
  };

  return (
    <Paper sx={{ p: 4, m: 4, borderRadius: 3 }}>
      <Typography variant="h6" sx={{ mb: 3 }}>
        Student List
      </Typography>

      <Box sx={{ display: "flex", gap: 2, mb: 4 }}>
        <TextField
          size="small"
          label="Telephone"
          value={telephone}
          onChange={(e) => setTelephone(e.target.value)}
        />
        <Button variant="contained" onClick={handleSearch}>
          Search
        </Button>
      </Box>

      <StudentTable students={students} />
    </Paper>
  );
}

