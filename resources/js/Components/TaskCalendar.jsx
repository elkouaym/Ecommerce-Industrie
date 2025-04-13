import React from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';

const localizer = momentLocalizer(moment);

export default function TaskCalendar({ tasks }) {
  const events = tasks.map(task => ({
    id: task.id,
    title: task.title,
    start: task.due_date ? new Date(task.due_date) : new Date(),
    end: task.due_date ? new Date(task.due_date) : new Date(),
    allDay: true,
  }));

  return (
    <div className="p-6 bg-white shadow-md rounded-lg mt-6">
      <h2 className="text-2xl font-bold mb-4">Task Calendar</h2>
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 500 }}
      />
    </div>
  );
}
