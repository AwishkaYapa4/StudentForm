import axios from "axios";

const API_URL = "http://localhost:5143/api/Student";

export const addStudent = (student) => {
  return axios.post(API_URL, {
    name: student.name,
    address: student.address,
    dob: student.dob,
    gender: student.gender,
    email: student.email,
    telephone: student.telephone,
  });
};

export const getAllStudents = () => {
  return axios.get(API_URL);
  
};

export const getStudentByTelephone = (telephone) => {
  return axios.get(`${API_URL}/${telephone}`);
};

export const deleteStudent = (telephone) =>
  axios.delete(`${API_URL}/${telephone}`);
