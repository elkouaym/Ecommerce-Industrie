import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css"; // Default styles

export default function ReactCalendar() {
  const [selectedDate, setSelectedDate] = useState(new Date());

  return (
    <div className="bg-white p-6 shadow-sm rounded-lg">
      <h2 className="text-xl font-bold mb-4">Task Calendar</h2>
      <Calendar
        onChange={setSelectedDate}
        value={selectedDate}
        className="border rounded-md p-4"
      />
      <p className="mt-4 text-gray-600">
        Selected Date: <strong>{selectedDate.toDateString()}</strong>
      </p>
    </div>
  );
}
