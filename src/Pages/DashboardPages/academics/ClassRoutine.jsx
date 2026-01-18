import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ClassRoutine = () => {
  const [formData, setFormData] = useState({
    classId: '',
    sectionId: '',
    subjectId: '',
    teacherId: '',
    startTime: '',
    endTime: '',
  });

  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    // Load dropdown data from your API
    axios.get('/api/classes/')
      .then(res => {
        const data = Array.isArray(res.data) ? res.data : res.data.data;
        setClasses(data);
      });

    axios.get('/api/sections/')
      .then(res => {
        const data = Array.isArray(res.data) ? res.data : res.data.data;
        setSections(data);
      });

    axios.get('/api/subjects/')
      .then(res => {
        const data = Array.isArray(res.data) ? res.data : res.data.data;
        setSubjects(data);
      });

    axios.get('/api/teachers/')
      .then(res => {
        const data = Array.isArray(res.data) ? res.data : res.data.data;
        setTeachers(data);
      });
  }, []);

  const handleChange = (e) => {
    setFormData({ 
      ...formData,
      [e.target.name]: e.target.value 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/class-routine/', formData);
      alert('Routine added successfully!');
      setFormData({
        classId: '',
        sectionId: '',
        subjectId: '',
        teacherId: '',
        startTime: '',
        endTime: '',
      });
    } catch (err) {
      console.error(err);
      alert('Something went wrong!');
    }
  };

  return (
    <div className="p-4 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4">Add Class Routine</h2>
      <form onSubmit={handleSubmit} className="space-y-4">

        <select name="classId" value={formData.classId} onChange={handleChange} required className="w-full p-2 border">
          <option value="">Select Class</option>
          {Array.isArray(classes) && classes.map(cls => (
            <option key={cls.id} value={cls.id}>{cls.name}</option>
          ))}
        </select>

        <select name="sectionId" value={formData.sectionId} onChange={handleChange} required className="w-full p-2 border">
          <option value="">Select Section</option>
          {Array.isArray(sections) && sections.map(sec => (
            <option key={sec.id} value={sec.id}>{sec.name}</option>
          ))}
        </select>

        <select name="subjectId" value={formData.subjectId} onChange={handleChange} required className="w-full p-2 border">
          <option value="">Select Subject</option>
          {Array.isArray(subjects) && subjects.map(sub => (
            <option key={sub.id} value={sub.id}>{sub.name}</option>
          ))}
        </select>

        <select name="teacherId" value={formData.teacherId} onChange={handleChange} required className="w-full p-2 border">
          <option value="">Select Teacher</option>
          {Array.isArray(teachers) && teachers.map(teacher => (
            <option key={teacher.id} value={teacher.id}>{teacher.name}</option>
          ))}
        </select>

        <input
          type="time"
          name="startTime"
          value={formData.startTime}
          onChange={handleChange}
          required
          className="w-full p-2 border"
        />

        <input
          type="time"
          name="endTime"
          value={formData.endTime}
          onChange={handleChange}
          required
          className="w-full p-2 border"
        />

        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          Add Routine
        </button>
      </form>
    </div>
  );
};

export default ClassRoutine;
