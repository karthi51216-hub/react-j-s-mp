import { Button } from "./components/button.jsx";
import Greeting from "./components/greeting.jsx";
import PersonalBio from "./components/personal.jsx";
import HobbiesList from "./components/hobbies.jsx";
import WelcomeMessage from "./components/welcome.jsx";
import ClickCounter from "./components/counter.jsx";
import Clock from "./components/timer.jsx";
import StudentList from "./components/student.jsx";
import TaskManager from "./components/taskmanager.jsx";
import NumberFilter from "./components/number filter.jsx";
import { useState } from "react";
import TodoList from "./components/Todo list.jsx";
import LoginForm from "./components/login form.jsx";
import ContactForm  from "./components/contact.jsx"; 
import SubscriptionForm from "./components/sunscription.jsx";
import React from "react";
import { Routes, Route, NavLink, Link } from "react-router-dom";
import Navbar from "./components/navbar.jsx";
import Home from "./components/pages.js/home.jsx";
import About from "./components/pages.js/about.jsx";
import Contact from "./components/pages.js/contact.jsx";
import './App.css';
import Services from "./components/pages.js/services.jsx";
 import Post from "./components/post.jsx"; 
import MovieList from "./components/movies.jsx";
import MovieDetails from "./components/moviesdetail.jsx";




function App() {
    const myHobbies = ["Reading", "Cycling", "Cooking", "Photography"];
    const isVisible = true;

    const tasks = [
        { id: 1, text: "Learn React basics", completed: false },
        { id: 2, text: "Build a Task Manager", completed: false },
        { id: 3, text: "Teach students with demo", completed: false },
    ];


 const [movies, setMovies] = useState([]);


    const handleClick = () => {
        alert("Button clicked!");
    };



    const posts = [
  { id: 1, title: "React Basics", content: "This post explains React basics..." },
  { id: 2, title: "Routing in React", content: "This post explains routing in React..." },
  { id: 3, title: "State Management", content: "This post explains state management..." }
];


    return (
        <>
            <div>
                <Button label="Click Me" onClick={handleClick} />
            </div>
            <div>
                <Greeting name="karthi" />
            </div>
            <div>
                <PersonalBio
                    name="karthi"
                    age="25"
                    bio="i am a software developer" />
            </div>
            <main>
                <HobbiesList hobbies={myHobbies} />
            </main>
              <div>
                <WelcomeMessage />
               </div>
                  

             <div>
                <h2>Welcome to My React App</h2>
                <ClickCounter />
             </div>
                
              <div>
                {isVisible && <p>Hello, World!</p>}
            </div>

            <div>
                <h1>React Class Component Timer Demo</h1>
                   <Clock />
             </div>
              

         <div>
          <h1>Welcome to My App</h1>
         <StudentList /> 
         </div>

          <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
           <h2> Task Manager</h2>
          <TaskManager initialTasks={tasks} />
          </div>

         <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
           <h1> Welcome to My React App</h1>
         <Greeting />
       </div>


        <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      <h1> Number Filter </h1>
      <NumberFilter />
    </div>


   <div>
      <LoginForm />
    </div>

         <div >
            <TodoList/>
          </div> 

          <div>
            <ContactForm />
          </div>

         <div>
            <SubscriptionForm />
         </div>

         <div>
          <Navbar />
          {/* Navigation Bar */}
          <nav className="navbar">
            <NavLink to="/" className="nav-link">
              Home
            </NavLink>
            <NavLink to="/services" className="nav-link">
              Services
            </NavLink>
            <NavLink to="/contact" className="nav-link">
              Contact
            </NavLink>
          
          </nav>
          
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/services" element={<Services />} />
            <Route path="/post/:id" element={<Post />} />
            <Route path="/movies" element={<MovieList />} />
            <Route path="/movie/:id" element={<MovieDetails />} />  

          </Routes>
          </div>

    
 <div>
      <h1>Movies</h1>
      <ul>
        {movies.map(movie => (
          <li key={movie.id}>
            <Link to={`/movie/${movie.id}`}>{movie.title}</Link>
          </li>
        ))}
      </ul>
    </div>


        </>
    );
}

export default App;
