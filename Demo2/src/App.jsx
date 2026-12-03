//import React from "react";
//import Navbar from "./components/Navbar";
//import Hero from "./components/Hero";
//import About from "./components/About";
//import Courses from "./components/Courses";
//import Footer from "./components/Footer";
//import Student from "./components/Student";
//import "./App.css";

{/*function App() {
  return (
    <>
      <section className="courses" id="courses">
        <h2>Our Courses</h2>

        <div className="course-container">

          <Courses
            title="Web Development"
            description="Learn HTML, CSS, JavaScript and React."
            duration="3 Months"
          />

          <Courses
            title="Python Programming"
            description="Learn Python programming from basics."
            duration="2 Months"
          />

          <Courses
            title="UI/UX Design"
            description="Learn modern user interface design."
            duration="2 Months"
          />

        </div>
      </section>
    </>
  );
}

export default App;*/}
// import {useState } from "react";
// function App(){
  // const [count, setCount] = useState(0);
  // function increment(){
  //   setCount(count + 1)
  //   console.log(count);
  // }
  // function decrement(){
  //   setCount(count - 1)
  //   console.log(count);}
  // const [fours, setFours] = useState(0);
  // const [sixes, setSixes] = useState(0);
  // const totalScore = fours * 4 + sixes * 6;
  // return(
    // <div>
    //   <h1>Count : {count}</h1>
    //   <button onClick={increment}>Increment</button><br /><br />
    //   <button onClick={decrement}>Decrement</button><br /><br />
    //   <button onClick={()=>setCount(0)}>Reset</button>
    // </div>
    // <div>
    //   <h1> Count : {count}</h1>
    //   <button onClick={()=>{setCount(count + 1)
    //      console.log(count+1);}}>Increment</button><br /><br />
    //   <button onClick={()=>{setCount(count - 1)
    //      console.log(count-1);}}>Decrement</button><br /><br />
    //   <button onClick={()=>setCount(0)}>Reset</button>

    // </div>

//     <div>
//       <h1>Cricket Score Counter</h1>
//         <button onClick={() => setFours(fours + 1)}> 4 Runs</button><br/>
//         <button onClick={() => setSixes(sixes + 1)}>6 Runs</button>
//         <h2>Number of 4s: {fours}</h2>
//         <h2>Number of 6s: {sixes}</h2>
//         <h1>Total Score: {totalScore}</h1>
//       <button onClick={() => {setFours(0);setSixes(0);}}> Reset Score</button>
//     </div>
//   )
// }
// export default App;
// import { useEffect} from "react";
// function App(){
//   useEffect(()=>{
//     console.log("Use Effect is Working");
//   })
//   return(
//     <div>
//       <h1>Hello World</h1>
//     </div>
//   )
// }
// export default App;

// 2. with dependency array
// import { useEffect} from "react";
// function App(){
//   useEffect(()=>{
//     console.log("Use Effect is Working");
//   },[])
//   return(
//     <div>
//       <h1>Hello World</h1>
//     </div>
//   )
// }
// export default App;

//3.Dependency array with value
import { useEffect,useState} from "react";
function App(){
  const[count,setCount]=useState(0);
  useEffect(()=>{
    console.log("Use Effect is Working");
  },[count])
  return(
    <div>
      <h1>Count:{count}</h1>
      <button onClick={()=>setCount(count+1)}>Increment</button>
    </div>
  )
}
export default App;