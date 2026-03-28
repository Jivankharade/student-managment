import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BookOpen, Users, Clock, Plus, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', description: '', duration: '' });
  const { user } = useAuth();

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/courses');
      setCourses(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/courses', {
        ...formData,
        duration: Number(formData.duration)
      });
      setIsAddOpen(false);
      setFormData({ name: '', description: '', duration: '' });
      fetchCourses();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to add course');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Courses & Programs</h2>
        {user?.role === 'ADMIN' && (
          <button onClick={() => setIsAddOpen(true)} className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg transition-colors">
            <Plus size={20} />
            <span>New Course</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map(course => (
          <div key={course.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 rounded-xl">
                  <BookOpen size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{course.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{course.description}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-6">
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-900/50 px-3 py-1.5 rounded-lg w-fit">
                <Clock size={16} className="text-gray-400" />
                <span>{course.duration} Years</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-900/50 px-3 py-1.5 rounded-lg w-fit">
                <Users size={16} className="text-gray-400" />
                <span>{course._count?.students || 0} Students</span>
              </div>
            </div>

            <div className="mt-6 border-t border-gray-100 dark:border-gray-700 pt-4">
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Subjects Included:</h4>
              <div className="flex flex-wrap gap-2">
                {course.subjects.map(sub => (
                  <span key={sub.id} className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md text-xs font-medium border border-gray-200 dark:border-gray-600">
                    {sub.code}: {sub.name}
                  </span>
                ))}
                {course.subjects.length === 0 && <span className="text-sm text-gray-500">No subjects assigned yet.</span>}
              </div>
            </div>
          </div>
        ))}
      </div>

      {isAddOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Create New Course</h3>
              <button onClick={() => setIsAddOpen(false)} className="text-gray-500 hover:text-gray-700"><X size={20}/></button>
            </div>
            <form onSubmit={handleAddSubmit} className="space-y-4">
              <input required placeholder="Course Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white" />
              <input required placeholder="Description" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white" />
              <input required type="number" placeholder="Duration (Years)" value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white" />
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsAddOpen(false)} className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium">Cancel</button>
                <button type="submit" className="flex-1 px-4 py-2 bg-brand-600 text-white rounded-lg font-medium">Confirm Add</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Courses;
