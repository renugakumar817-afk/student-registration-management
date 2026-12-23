import { useEffect, useMemo, useState } from "react";
import { Search, UserPlus, Users, GraduationCap, Pencil, Trash2, X, BookOpen, Mail, Phone, Hash } from "lucide-react";

const starterStudents = [
  { id: 1, name: "Aarav Kumar", email: "aarav@example.com", phone: "9876543210", course: "Computer Science", year: "2nd Year" },
  { id: 2, name: "Diya Sharma", email: "diya@example.com", phone: "9876501234", course: "Information Technology", year: "1st Year" },
  { id: 3, name: "Rohan Das", email: "rohan@example.com", phone: "9123456780", course: "Electronics", year: "3rd Year" }
];

const emptyForm = { name: "", email: "", phone: "", course: "", year: "" };

function StudentForm({ onSave, editingStudent, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(editingStudent || emptyForm);
    setErrors({});
  }, [editingStudent]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter the student's name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (!/^\d{10}$/.test(form.phone)) next.phone = "Phone number must contain 10 digits.";
    if (!form.course) next.course = "Please select a course.";
    if (!form.year) next.year = "Please select a year.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function submit(event) {
    event.preventDefault();
    if (validate()) {
      onSave({ ...form, name: form.name.trim() });
      setForm(emptyForm);
      setErrors({});
    }
  }

  return (
    <form className="student-form" onSubmit={submit} noValidate>
      <div className="form-heading">
        <div>
          <p className="eyebrow">{editingStudent ? "UPDATE RECORD" : "NEW RECORD"}</p>
          <h2>{editingStudent ? "Edit student" : "Register a student"}</h2>
        </div>
        {editingStudent && <button type="button" className="icon-button" onClick={onCancel} aria-label="Cancel editing"><X size={18} /></button>}
      </div>

      <label>Full name</label>
      <input name="name" value={form.name} onChange={updateField} placeholder="Enter student name" />
      {errors.name && <small className="error">{errors.name}</small>}

      <label>Email address</label>
      <div className="input-wrap"><Mail size={17} /><input name="email" type="email" value={form.email} onChange={updateField} placeholder="student@example.com" /></div>
      {errors.email && <small className="error">{errors.email}</small>}

      <label>Phone number</label>
      <div className="input-wrap"><Phone size={17} /><input name="phone" inputMode="numeric" maxLength="10" value={form.phone} onChange={updateField} placeholder="10-digit mobile number" /></div>
      {errors.phone && <small className="error">{errors.phone}</small>}

      <label>Course</label>
      <select name="course" value={form.course} onChange={updateField}>
        <option value="">Choose a course</option>
        <option>Computer Science</option>
        <option>Information Technology</option>
        <option>Electronics</option>
        <option>Mechanical Engineering</option>
        <option>Business Administration</option>
      </select>
      {errors.course && <small className="error">{errors.course}</small>}

      <label>Academic year</label>
      <select name="year" value={form.year} onChange={updateField}>
        <option value="">Choose year</option>
        <option>1st Year</option><option>2nd Year</option><option>3rd Year</option><option>4th Year</option>
      </select>
      {errors.year && <small className="error">{errors.year}</small>}

      <button className="primary-button form-submit" type="submit"><UserPlus size={18} /> {editingStudent ? "Save changes" : "Add student"}</button>
      {editingStudent && <button className="cancel-button" type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}

function App() {
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem("studenthub-records");
      return saved ? JSON.parse(saved) : starterStudents;
    } catch {
      return starterStudents;
    }
  });
  const [search, setSearch] = useState("");
  const [editingStudent, setEditingStudent] = useState(null);

  useEffect(() => {
    localStorage.setItem("studenthub-records", JSON.stringify(students));
  }, [students]);

  const visibleStudents = useMemo(() => {
    const term = search.toLowerCase().trim();
    return students.filter(student =>
      [student.name, student.email, student.course, student.year].some(value => value.toLowerCase().includes(term))
    );
  }, [students, search]);

  function saveStudent(student) {
    if (editingStudent) {
      setStudents(current => current.map(item => item.id === editingStudent.id ? { ...student, id: editingStudent.id } : item));
      setEditingStudent(null);
    } else {
      setStudents(current => [{ ...student, id: Date.now() }, ...current]);
    }
  }

  function deleteStudent(id) {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents(current => current.filter(student => student.id !== id));
      if (editingStudent?.id === id) setEditingStudent(null);
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark"><GraduationCap size={22} /></span> StudentHub</a>
        <span className="top-label">STUDENT MANAGEMENT PORTAL</span>
      </header>

      <main className="main-content">
        <section className="welcome">
          <div>
            <p className="eyebrow">DASHBOARD / STUDENTS</p>
            <h1>Student <span>Management</span></h1>
            <p className="subtitle">Keep student records organized, simple and accessible.</p>
          </div>
          <div className="welcome-icon"><GraduationCap size={34} /></div>
        </section>

        <section className="stats-grid">
          <div className="stat-card"><span className="stat-icon purple"><Users size={20} /></span><div><p>Total students</p><strong>{students.length}</strong></div></div>
          <div className="stat-card"><span className="stat-icon blue"><BookOpen size={20} /></span><div><p>Courses offered</p><strong>5</strong></div></div>
          <div className="stat-card"><span className="stat-icon green"><GraduationCap size={20} /></span><div><p>Academic years</p><strong>4</strong></div></div>
        </section>

        <section className="content-grid">
          <div className="panel form-panel">
            <StudentForm onSave={saveStudent} editingStudent={editingStudent} onCancel={() => setEditingStudent(null)} />
          </div>

          <div className="panel records-panel">
            <div className="records-heading">
              <div><p className="eyebrow">DIRECTORY</p><h2>Student records</h2></div>
              <span className="count-pill">{students.length} total</span>
            </div>
            <div className="search-box"><Search size={18} /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search by name, email or course..." /></div>
            <div className="student-list">
              {visibleStudents.length === 0 ? (
                <div className="empty-state"><Users size={30} /><h3>No students found</h3><p>Try another search or add a new student.</p></div>
              ) : visibleStudents.map(student => (
                <article className="student-card" key={student.id}>
                  <div className="avatar">{student.name.split(" ").map(part => part[0]).slice(0, 2).join("").toUpperCase()}</div>
                  <div className="student-info">
                    <h3>{student.name}</h3>
                    <p>{student.email}</p>
                    <div className="student-meta"><span><Hash size={13} /> {student.phone}</span><span>{student.course}</span><span>{student.year}</span></div>
                  </div>
                  <div className="actions">
                    <button className="icon-button edit" onClick={() => setEditingStudent(student)} aria-label={`Edit ${student.name}`}><Pencil size={17} /></button>
                    <button className="icon-button delete" onClick={() => deleteStudent(student.id)} aria-label={`Delete ${student.name}`}><Trash2 size={17} /></button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <footer>© 2026 StudentHub. Built with React.</footer>
      </main>
    </div>
  );
}

export default App;
