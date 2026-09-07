import addtodo from './addTodo.css';
import React, { useEffect, useState, useRef } from "react";
import api from '../api';
import { RxCross1 } from "react-icons/rx";
import {  SlArrowLeft, SlArrowRight } from "react-icons/sl";

function AddTodoComponent({isOpen, user, setUser, selectedDate, onClose}) {
    const [text, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [time, setTime] = useState('');

    const handleSave = async () => {
        onClose()
    }

    if (!isOpen) return null;

    return (
        <div className="overlay">
            <div className="add-todo-overlay">
                <div className="todo-contents">
                    <div className="header-contents">

                        <SlArrowLeft className="date-arrow" />
                        <p className="date">{selectedDate}</p>
                        <SlArrowRight className="date-arrow" />

                        <RxCross1 id="close-button" 
                            onClick={() => {
                                onClose();
                            }}/>
                    </div>
                    <div>                        
                        <p>Title:</p>
                        <div className="input-box-wrapper">
                        <input 
                                className="add-todo-message-field" 
                                type="text" 
                                placeholder="Enter your todo title..."
                                value={text}
                                maxLength={40}
                                onChange={(e) => setTitle(e.target.value)}
                            />
                        </div>
                        <p>Description:</p>
                        <div className="input-box-wrapper">
                        <input 
                                className="add-todo-message-field" 
                                type="text" 
                                placeholder="Describe your todo..."
                                maxLength={100}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                        </div>
                        <button className="save-button" onClick={handleSave}>Save</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AddTodoComponent;