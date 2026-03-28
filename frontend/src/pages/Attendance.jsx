import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar as CalendarIcon, CheckCircle, XCircle } from 'lucide-react';

const Attendance = () => {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [students, setStudents] = useState([]);
  const [attendanceRecords, setAttendanceRecords] = useState({});

  useEffect(() => {
    fetchData();
  }, [date]);

  const fetchData = async () => {
    try {
      const { data: stdData } = await axios.get('http://localhost:5000/api/students');
      const { data: attData } = await axios.get(`http://localhost:5000/api/attendance?date=${date}`);
      
      setStudents(stdData);
      
      const recordMap = {};
      attData.forEach(r => {
        recordMap[r.studentId] = r.status;
      });
      setAttendanceRecords(recordMap);
    } catch (err) {
      console.error(err);
    }
  };

  const handleStatusChange = (studentId, status) => {
    setAttendanceRecords(prev => ({ ...prev, [studentId]: status }));
  };

  const submitAttendance = async () => {
    try {
      const payload = {
        date,
        records: Object.entries(attendanceRecords).map(([id, status]) => ({
          studentId: Number(id),
          status
        }))
      };
      await axios.post('http://localhost:5000/api/attendance', payload);
      alert('Attendance saved successfully!');
    } catch (err) {
      alert('Failed to save attendance.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Attendance Tracking</h2>
        
        <div className="flex items-center gap-4 bg-white dark:bg-gray-800 p-2 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700">
          <CalendarIcon className="text-brand-600 dark:text-brand-500 ml-2" />
          <input 
            type="date"
            className="bg-transparent border-none text-gray-900 dark:text-white focus:ring-0 text-sm font-medium"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
        <table className="w-full text-left text-sm text-gray-600 dark:text-gray-300">
          <thead className="bg-gray-50 dark:bg-gray-900/50 text-gray-900 dark:text-white font-semibold">
            <tr>
              <th className="px-6 py-4">S.No</th>
              <th className="px-6 py-4">Student Name</th>
              <th className="px-6 py-4">Enrollment No</th>
              <th className="px-6 py-4 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
            {students.map((s, idx) => (
              <tr key={s.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                <td className="px-6 py-4">{idx + 1}</td>
                <td className="px-6 py-4 font-medium">{s.firstName} {s.lastName}</td>
                <td className="px-6 py-4 text-brand-600 dark:text-brand-400">{s.enrollmentNo}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => handleStatusChange(s.id, 'PRESENT')}
                      className={`px-4 py-1.5 rounded-full font-medium text-xs flex items-center gap-1 transition-colors ${
                        attendanceRecords[s.id] === 'PRESENT'
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 ring-2 ring-green-500'
                          : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300 hover:bg-green-50'
                      }`}
                    >
                      <CheckCircle size={14} /> Present
                    </button>
                    <button
                      onClick={() => handleStatusChange(s.id, 'ABSENT')}
                      className={`px-4 py-1.5 rounded-full font-medium text-xs flex items-center gap-1 transition-colors ${
                        attendanceRecords[s.id] === 'ABSENT'
                          ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 ring-2 ring-red-500'
                          : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300 hover:bg-red-50'
                      }`}
                    >
                      <XCircle size={14} /> Absent
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end mt-4">
        <button 
          onClick={submitAttendance}
          className="bg-brand-600 hover:bg-brand-700 text-white px-6 py-2.5 rounded-lg shadow font-medium transition-colors"
        >
          Save Attendance
        </button>
      </div>
    </div>
  );
};

export default Attendance;
