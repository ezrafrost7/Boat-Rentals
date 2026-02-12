import { useState } from 'react';
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  addMonths,
  subMonths,
  isSameMonth,
  isSameDay,
  isBefore,
  isWithinInterval,
  startOfDay,
} from 'date-fns';

export default function Calendar({ onRangeSelect, bookedDates = [] }) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [hoveredDate, setHoveredDate] = useState(null);

  const today = startOfDay(new Date());

  function isBooked(date) {
    return bookedDates.some(
      (range) =>
        isWithinInterval(date, { start: range.start, end: range.end })
    );
  }

  function isInRange(date) {
    if (startDate && endDate) {
      return isWithinInterval(date, { start: startDate, end: endDate });
    }
    if (startDate && hoveredDate && !endDate) {
      const rangeStart = isBefore(hoveredDate, startDate) ? hoveredDate : startDate;
      const rangeEnd = isBefore(hoveredDate, startDate) ? startDate : hoveredDate;
      return isWithinInterval(date, { start: rangeStart, end: rangeEnd });
    }
    return false;
  }

  function handleDateClick(date) {
    if (isBefore(date, today) || isBooked(date)) return;

    if (!startDate || (startDate && endDate)) {
      setStartDate(date);
      setEndDate(null);
      onRangeSelect(null, null);
    } else {
      const newEnd = isBefore(date, startDate) ? startDate : date;
      const newStart = isBefore(date, startDate) ? date : startDate;

      // Check if any booked date falls within the selected range
      const hasConflict = bookedDates.some(
        (range) =>
          isWithinInterval(range.start, { start: newStart, end: newEnd }) ||
          isWithinInterval(range.end, { start: newStart, end: newEnd })
      );

      if (hasConflict) {
        setStartDate(date);
        setEndDate(null);
        return;
      }

      setStartDate(newStart);
      setEndDate(newEnd);
      onRangeSelect(newStart, newEnd);
    }
  }

  function renderHeader() {
    return (
      <div className="calendar-header">
        <button
          className="calendar-nav"
          onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
        >
          ‹
        </button>
        <h3 className="calendar-month">{format(currentMonth, 'MMMM yyyy')}</h3>
        <button
          className="calendar-nav"
          onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
        >
          ›
        </button>
      </div>
    );
  }

  function renderDays() {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return (
      <div className="calendar-weekdays">
        {days.map((day) => (
          <div key={day} className="calendar-weekday">
            {day}
          </div>
        ))}
      </div>
    );
  }

  function renderCells() {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const calStart = startOfWeek(monthStart);
    const calEnd = endOfWeek(monthEnd);

    const rows = [];
    let days = [];
    let day = calStart;

    while (day <= calEnd) {
      for (let i = 0; i < 7; i++) {
        const currentDay = day;
        const disabled = isBefore(currentDay, today) || isBooked(currentDay);
        const isCurrentMonth = isSameMonth(currentDay, monthStart);
        const isStart = startDate && isSameDay(currentDay, startDate);
        const isEnd = endDate && isSameDay(currentDay, endDate);
        const inRange = isInRange(currentDay);

        let className = 'calendar-cell';
        if (!isCurrentMonth) className += ' outside';
        if (disabled) className += ' disabled';
        if (isStart) className += ' range-start';
        if (isEnd) className += ' range-end';
        if (inRange && !isStart && !isEnd) className += ' in-range';
        if (isSameDay(currentDay, today)) className += ' today';

        days.push(
          <div
            key={currentDay.toString()}
            className={className}
            onClick={() => handleDateClick(currentDay)}
            onMouseEnter={() => setHoveredDate(currentDay)}
          >
            <span>{format(currentDay, 'd')}</span>
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div className="calendar-row" key={day.toString()}>
          {days}
        </div>
      );
      days = [];
    }

    return <div className="calendar-body">{rows}</div>;
  }

  return (
    <div className="calendar">
      {renderHeader()}
      {renderDays()}
      {renderCells()}
      {startDate && (
        <div className="calendar-selection">
          <span>
            {format(startDate, 'MMM d, yyyy')}
            {endDate ? ` → ${format(endDate, 'MMM d, yyyy')}` : ' → select end date'}
          </span>
        </div>
      )}
    </div>
  );
}
