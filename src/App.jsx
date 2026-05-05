import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
const courseTitle = "Advanced Web Development";
function App() {
  
const studentName = "Fatma Ezzahra";

  const student = {
    name: "Fatma Ezzahra",
    age: 22,
    track: "Business / Web Dev"
  };

  function sayHello() {
    return "Hello " + studentName + "!";
  }

  return (
    <div>
      <h1>My First React Assignment</h1>

      <p>My name is {studentName}</p>

      <p>Welcome to {courseTitle}, {studentName}!</p>

      <label htmlFor="nameInput">Enter your name:</label>
      <input type="text" id="nameInput" />

      <p>Name: {student.name}</p>
      <p>Age: {student.age}</p>
      <p>Track: {student.track}</p>

      <p>{sayHello()}</p>

      {/* Reflection */}
      {/*
        1. I understand JSX and components better now.
        2. I still find functions inside JSX slightly confusing.
        3. I forgot to use {} around variables at first and fixed it.
      */}
    </div>
  );

}

export default App
