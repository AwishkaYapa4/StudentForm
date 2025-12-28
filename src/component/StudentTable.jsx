import { Table, TableHead, TableRow, TableCell, TableBody } from "@mui/material";
import { deleteStudent } from "../api/studentApi";


export default function StudentTable({ students }) {
  const handleDelete = async (telephone) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    try {
      await deleteStudent(telephone);
      alert("Student deleted successfully");
      window.location.reload(); // simple refresh
    } catch (error) {
      alert("Delete failed");
    }
  };
  return (
    <Table>
      <TableHead>
        <TableRow  sx={{ px: "20px" }}>
          <TableCell >Name</TableCell>
          <TableCell>Date of Birth</TableCell>
          <TableCell>Email</TableCell>
          <TableCell>Telephone</TableCell>
            <TableCell>Action</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {students.map((student, idx) => (
          <TableRow key={idx}>
            <TableCell >{student.name}</TableCell>
            <TableCell>{student.dob}</TableCell>
            <TableCell>{student.email}</TableCell>
            <TableCell>{student.telephone}</TableCell>
            <TableCell align="center">
              <button onClick={() => handleDelete(student.telephone)}>Delete</button>
          
            
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
