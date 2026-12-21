import "./dashboard.css";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link  } from "react-router-dom";
import api from "./api";
// Icons
import { BsPersonFill } from "react-icons/bs";
import { AiFillHome } from "react-icons/ai";
import { FaPlus } from "react-icons/fa";
import { BsEmojiSmile } from "react-icons/bs";


import Calendar from "./components/Calendar";
import EditStatus from "./components/EditStatus";
import AddTodoComponent from "./components/AddTodo";



function Dashboard({ user, setUser }) {
    const [isProfileEditOpen, setProfileEditOpen] = useState(false);
    const [isAddTodoOpen, setAddTodoOpen] = useState(false);
    const [selectedDate, setSelectedDate] = useState(null);
    const [todos, setTodos] = useState([]);

    const handleBannerClick = () => {
        setProfileEditOpen(true);
    }

    const handleAddTodo = (newTodo) => {
        setTodos((prev) => [
            ...prev,
            {
                id: Date.now(),
                title: newTodo.title,
                date: newTodo.date || new Date().toISOString().slice(0, 10),
                completed: false,
            },
        ]);
    };

    return (
        <div className="dashboard-container">
            <title>Dashboard</title>

            {/* Left Side Group */}
            <div className="left-side-container">

                {/* Profile Banner */}
                <div className="profile-banner" onClick={handleBannerClick}>
                    <div className="profile-img">
                        <img src={`http://localhost:8000${user.profileImage}`} alt="profile"></img>
                    </div>
                    <div className="profile-detail">
                        <p id="name">{user.username}</p>
                        <p id="status-message">{user.statusMessage}</p>
                    </div>
                    <div className="status-emoji">
                        <p id="emoji">{user.statusEmoji ? user.statusEmoji : <BsEmojiSmile id="emoji-icon"/>}</p>
                    </div>
                </div>

                {/* Calendar UI */}
                <Calendar 
                    className="calendar-view"
                    setSelectedDate={setSelectedDate}
                />
            </div>

            {/* Right Side Container */}
            <section className="right-side-container">
                <div className="todo-header">
                    <h2>Todo List</h2>
                    <div className="todo-list">
                        <p>Hello this is right side container</p>
                    </div>
                </div>
            </section>

            {/* Navigation Bottom bar */}
            <div className="bottom-container">
                <div id="home-group">
                    <button className="wrap-icon"><AiFillHome id="home-button"/></button>
                </div>
                <div id="add-category-group">
                    <button className="wrap-icon" onClick={handleAddTodo}>
                        <FaPlus id="add-category-button"/>
                    </button>
                </div>
                <div id="profile-group">
                    <button className="wrap-icon"><Link to="/profile"><BsPersonFill id="profile-button"/></Link></button>
                </div>
            </div>
            <EditStatus 
                isOpen={isProfileEditOpen}
                user={user}
                setUser={setUser}
                onClose={() => setProfileEditOpen(false)}
            />
            <AddTodoComponent 
                isOpen={isAddTodoOpen}
                user={user}
                setUser={setUser}
                selectedDate={selectedDate}
                onClose={() => setAddTodoOpen(false)}
            />
        </div>
    );
}

export default Dashboard;