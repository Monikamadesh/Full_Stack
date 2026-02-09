import { useEffect, useState } from "react";
import axios from "axios";
import React from 'react';

const App = () => {
  const[name, setName] = useState(" ");
  const[course,setCourse]=useState("");
  const[students,setStudents]=useState([]);
  

  //GET
  const getStudents = async()=>{
    const res=await axios.get("http://localhost:5000/students");
    setStudents(res.data);
  }
  
  //POST data
  const addStudent = async ()=>{
    await axios.post("http://localhost:5000/add", {
      name,course
    });
    getStudents();
    setName(" ");
    setCourse(" ");
  }

  //DELETE data
  const deleteStudent = async(id)=>{
    await axios.delete(`http://localhost:5000/delete/${id}`);
    getStudents();
  }

  useEffect(()=> {
    getStudents();
  },[]);

  return (
    <>
    <h1>Student List </h1>
    <label>Name:</label>
    <input type="text" placeholder="Enter name"
    value={name}
    onChange={(e)=> setName(e.target.value)}/><br/>

    <label>Course:</label>
    <input placeholder="Enter course"
    value={course}
    onChange={(e)=> setCourse(e.target.value)}/><br>
    </br>
    <center>
    <button onClick={addStudent}>Add</button>
    </center>

    {students.map((s) => (
      <div key={s._id}>
         {s.name} - {s.course}
         <button onClick={() => deleteStudent(s._id)}>Delete</button>
      </div>
    ))};
    </>
  );
};

export default App;
