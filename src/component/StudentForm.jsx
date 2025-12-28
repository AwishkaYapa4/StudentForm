import {
  Box,
  TextField,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
} from "@mui/material";
import { useState } from "react";

export default function StudentForm({ students, setStudents }) {
  const [form, setForm] = useState({
    name: "",
    address: "",
    dob: "",
    gender: "Male",
    email: "",
    telephone: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    setStudents([...students, form]);
    setForm({
      name: "",
      address: "",
      dob: "",
      gender: "Male",
      email: "",
      telephone: "",
    });
  };

  return (
   <Box
  sx={{
    display: "grid",
    gridTemplateColumns: "180px 1fr",
    rowGap: 2,
    columnGap: 2,
    alignItems: "center",
    pl: 2,
    paddingLeft: 20,
    paddingRight: 20,
  }}
>
  <Box>Full Name</Box>

  <TextField
    size="small"
    name="name"
    fullWidth
    value={form.name}
    onChange={handleChange}
  />

      <Box>Address</Box>
      <TextField size="small" name="address"
        value={form.address} onChange={handleChange} />
      <Box />
      <Box />

      <Box>Date of Birth</Box>
      <TextField type="date" size="small" name="dob"
        value={form.dob} onChange={handleChange} />


      <Box>Gender</Box>
      <RadioGroup row name="gender"
        value={form.gender} onChange={handleChange}>
        <FormControlLabel value="Male" control={<Radio size="small" />} label="Male" />
        <FormControlLabel value="Female" control={<Radio size="small" />} label="Female" />
      </RadioGroup>


      <Box>Email</Box>
      <TextField size="small" name="email"
        value={form.email} onChange={handleChange} />
      <Box />
      <Box />


      <Box>Telephone</Box>
      <TextField size="small" name="telephone"
        value={form.telephone} onChange={handleChange} />


      <Box />
      <Box sx={{ textAlign: "right" }}>
        <Button variant="contained" onClick={handleAdd}>
          Add
        </Button>
      </Box>
    </Box>
  );
}
