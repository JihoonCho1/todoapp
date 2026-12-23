import { SlArrowLeft } from "react-icons/sl";
import { SlArrowRight } from "react-icons/sl";
import { useState, useEffect } from "react";
import "./calendar.css";


function Calendar({ setSelectedDate }) {
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const monthsOfYear = [
        "January", 
        "February", 
        "March", 
        "April", 
        "May",                 
        "June", 
        "July", 
        "August", 
        "September", 
        "October", 
        "November", 
        "December"
    ];

    const currentDate = new Date();

    const [currentMonth, setCurrentMonth] = useState(currentDate.getMonth());
    const [currentYear, setCurrentYear] = useState(currentDate.getFullYear());
    const [currentDay, setCurrentDay] = useState(currentDate.getDate());
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Get How many days in a month and First day of month
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

    // Previous Month
    const prevMonth = () => {
        setCurrentMonth((prevMonth) => (prevMonth === 0 ? 11 : prevMonth - 1));
        setCurrentYear((prevYear) => (currentMonth === 0 ? prevYear - 1: prevYear));
    }

    // Next Month
    const nextMonth = () => {
        setCurrentMonth((prevMonth) => (prevMonth === 11 ? 0 : prevMonth + 1));
        setCurrentYear((prevYear) => (currentMonth === 11 ? prevYear + 1: prevYear));
    }

    // Log selected Date
    useEffect(() => {
        console.log(`Selected Date: ${currentDay}-${currentMonth+1}-${currentYear}`);
    }, [currentDay]);

    // Format Date to YYYY-MM-DD for API / DB query
    const formatApiDate = (year, monthIndex, dayNumber) => {
        const yyyy = String(year);
        const mm = String(monthIndex + 1).padStart(2, '0'); // monthIndex is 0-based
        const dd = String(dayNumber).padStart(2, '0');
        return `${yyyy}-${mm}-${dd}`;
    }

    // Format Date to DDth of MONTH, YYYY for Display only
    const formatDisplayDate = (dayNumber) => {
        let suffix = 'th';
        // If the day is 1, 21, or 31, use 'st'
        if (dayNumber % 10 === 1 && dayNumber !== 11) {
            suffix = 'st';
        } else if (dayNumber % 10 === 2 && dayNumber !== 12) {
            suffix = 'nd';
        } else if (dayNumber % 10 === 3 && dayNumber !== 13) {
            suffix = 'rd';
        }

        return `${dayNumber}${suffix} of ${monthsOfYear[currentMonth]}`;
    }

    // Set Selected Date when a day is clicked
    const handleDayClick = (dayNumber) => {
        setCurrentDay(dayNumber);
        
        const formattedDate = formatDisplayDate(dayNumber);

        setSelectedDate(formattedDate);
    }

    return (
        <div className="calendar-app">
            <div className="calendar">
                <div className="navigate-date">
                    <h2 className="month">{monthsOfYear[currentMonth]},</h2>
                    <h2 className="year">{currentYear}</h2>
                    <div className="buttons">
                        <SlArrowLeft className="button-icon" onClick={prevMonth}></SlArrowLeft>
                        <SlArrowRight className="button-icon" onClick={nextMonth}></SlArrowRight>
                    </div>
                </div>
                <div className="weekdays">
                    {daysOfWeek.map((day) => <span key={day}>{day}</span>)}
                </div>
            <div className="days">
                    {[...Array(firstDayOfMonth).keys()].map((_, index) => (<span key={`empty-${index}` } className="empty"/>))}
                    {[...Array(daysInMonth).keys()].map((dayIndex) => {
                        const dayNum = dayIndex + 1;
                        const isToday =
                            dayNum === currentDate.getDate() &&
                            currentMonth === currentDate.getMonth() &&
                            currentYear === currentDate.getFullYear();
                        
                        const isSelected = dayNum === Number(currentDay);

                        return (
                            <span
                                key={dayNum}
                                className={`day ${isToday ? 'current-day' : ''} ${isSelected ? 'selected-day' : ''}`}
                                onClick={() => handleDayClick(dayNum)}
                            >
                                {dayNum}
                            </span>
                        );
                    })}
                    
                </div>
            </div>
        </div>
    )
}

export default Calendar;