
const { useState, useEffect } = React;

// ==================================
// 1. STUDENT REGISTRATION COMPONENT
// ==================================

function StudentForm({ onAdd, editingStudent, onCancel }) {

    const emptyForm = {
        name: "",
        rollNo: "",
        email: "",
        phone: "",
        gender: "",
        course: "",
        year: ""
    };

    const [form, setForm] = useState(emptyForm);
    const [error, setError] = useState("");

    useEffect(() => {
        if (editingStudent) {
            setForm({
                name: editingStudent.name,
                rollNo: editingStudent.rollNo,
                email: editingStudent.email,
                phone: editingStudent.phone,
                gender: editingStudent.gender,
                course: editingStudent.course,
                year: editingStudent.year
            });
        } else {
            setForm(emptyForm);
        }

        setError("");
    }, [editingStudent]);

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (Object.values(form).some(value => !String(value).trim())) {
            setError("Please fill all the fields!");
            return;
        }

        if (!/^[A-Za-z\s.'-]+$/.test(form.name)) {
            setError("Please enter a valid student name!");
            return;
        }

        if (!/^[A-Za-z0-9/-]+$/.test(form.rollNo)) {
            setError("Please enter a valid roll number!");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            setError("Please enter a valid email address!");
            return;
        }

        if (!/^[0-9]{10}$/.test(form.phone)) {
            setError("Phone number must contain exactly 10 digits!");
            return;
        }

        const success = onAdd({
            ...form,
            id: editingStudent ? editingStudent.id : null
        });

        if (success) {
            setForm(emptyForm);
            setError("");
        } else {
            setError("This roll number is already registered!");
        }
    }

    return (
        <section className="card">

            <h2>
                {editingStudent ? "Update Student" : "New Student Registration"}
            </h2>

            <form onSubmit={handleSubmit} className="student-form">

                <input
                    name="name"
                    placeholder="Full Name"
                    value={form.name}
                    onChange={handleChange}
                />

                <input
                    name="rollNo"
                    placeholder="Roll Number"
                    value={form.rollNo}
                    onChange={handleChange}
                />

                <input
                    name="email"
                    type="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={handleChange}
                />

                <input
                    name="phone"
                    type="tel"
                    placeholder="10-digit Phone Number"
                    value={form.phone}
                    onChange={handleChange}
                />

                <select
                    name="gender"
                    value={form.gender}
                    onChange={handleChange}
                >
                    <option value="">Select Gender</option>
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                </select>

                <select
                    name="course"
                    value={form.course}
                    onChange={handleChange}
                >
                    <option value="">Select Department</option>

                    <optgroup label="Computer and IT">
                        <option value="Computer Science Engineering">Computer Science Engineering (CSE)</option>
                        <option value="Information Technology">Information Technology (IT)</option>
                        <option value="AI & DS">Artificial Intelligence and Data Science</option>
                        <option value="AI & ML">Artificial Intelligence and Machine Learning</option>
                        <option value="Data Science">Data Science</option>
                        <option value="Cyber Security">Cyber Security</option>
                        <option value="CSBS">Computer Science and Business Systems</option>
                        <option value="Information Science">Information Science</option>
                    </optgroup>

                    <optgroup label="Core Engineering">
                        <option value="ECE">Electronics and Communication Engineering</option>
                        <option value="EEE">Electrical and Electronics Engineering</option>
                        <option value="Mechanical">Mechanical Engineering</option>
                        <option value="Civil">Civil Engineering</option>
                        <option value="Mechatronics">Mechatronics Engineering</option>
                        <option value="Automobile">Automobile Engineering</option>
                        <option value="Aerospace">Aerospace Engineering</option>
                        <option value="Chemical">Chemical Engineering</option>
                    </optgroup>

                    <optgroup label="Emerging Technologies">
                        <option value="Robotics">Robotics and Automation</option>
                        <option value="IoT">Internet of Things</option>
                        <option value="Biotechnology">Biotechnology</option>
                        <option value="Biomedical">Biomedical Engineering</option>
                        <option value="Agricultural">Agricultural Engineering</option>
                        <option value="Food Technology">Food Technology</option>
                        <option value="Cyber Physical Systems">Cyber Physical Systems</option>
                    </optgroup>

                </select>

                <select
                    name="year"
                    value={form.year}
                    onChange={handleChange}
                >
                    <option value="">Select Academic Year</option>
                    <option value="First Year">First Year</option>
                    <option value="Second Year">Second Year</option>
                    <option value="Third Year">Third Year</option>
                    <option value="Final Year">Final Year</option>
                </select>

                {error && <p className="error">{error}</p>}

                <button type="submit">
                    {editingStudent ? "Save Changes" : "Register Student"}
                </button>

                {editingStudent && (
                    <button
                        type="button"
                        className="cancel"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>
                )}

            </form>
        </section>
    );
}


// ==================================
// 2. DASHBOARD COMPONENT
// ==================================

function Dashboard({ students }) {

    const female = students.filter(
        s => s.gender === "Female"
    ).length;

    const male = students.filter(
        s => s.gender === "Male"
    ).length;

    const departments = new Set(
        students.map(s => s.course)
    ).size;

    return (
        <div className="dashboard">

            <div className="stat-card">
                <h3>Total Students</h3>
                <p>{students.length}</p>
            </div>

            <div className="stat-card">
                <h3>Departments</h3>
                <p>{departments}</p>
            </div>

            <div className="stat-card">
                <h3>Female Students</h3>
                <p>{female}</p>
            </div>

            <div className="stat-card">
                <h3>Male Students</h3>
                <p>{male}</p>
            </div>

        </div>
    );
}


// ==================================
// 3. STUDENT TABLE COMPONENT
// ==================================

function StudentTable({ students, onEdit, onDelete }) {

    return (
        <section className="card">

            <h2>Student Records</h2>

            <div className="table-wrapper">

                <table>

                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Roll Number</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Gender</th>
                            <th>Department</th>
                            <th>Year</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {students.length === 0 ? (

                            <tr>
                                <td colSpan="8" className="empty">
                                    No student records found.
                                </td>
                            </tr>

                        ) : (

                            students.map(student => (

                                <tr key={student.id}>

                                    <td>{student.name}</td>
                                    <td>{student.rollNo}</td>
                                    <td>{student.email}</td>
                                    <td>{student.phone}</td>
                                    <td>{student.gender}</td>
                                    <td>{student.course}</td>
                                    <td>{student.year}</td>

                                    <td>
                                        <button
                                            onClick={() => onEdit(student)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete"
                                            onClick={() => onDelete(student.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            </div>

        </section>
    );
}


// ==================================
// 4. MAIN APPLICATION COMPONENT
// ==================================

function App() {

    const [students, setStudents] = useState(() => {
        try {
            const saved = JSON.parse(
                localStorage.getItem("students") || "[]"
            );

            return Array.isArray(saved) ? saved : [];
        } catch {
            return [];
        }
    });

    const [search, setSearch] = useState("");
    const [courseFilter, setCourseFilter] = useState("All");
    const [sortOrder, setSortOrder] = useState("name");
    const [editingStudent, setEditingStudent] = useState(null);

    // SAVE STUDENT DATA AUTOMATICALLY

    useEffect(() => {
        localStorage.setItem(
            "students",
            JSON.stringify(students)
        );
    }, [students]);


    // ADD OR UPDATE STUDENT

    function saveStudent(student) {

        const duplicate = students.some(s =>
            s.rollNo.toLowerCase() ===
            student.rollNo.toLowerCase() &&
            s.id !== student.id
        );

        if (duplicate) {
            return false;
        }

        if (editingStudent) {

            setStudents(old =>
                old.map(s =>
                    s.id === student.id ? student : s
                )
            );

            setEditingStudent(null);

            alert("Student updated successfully!");

        } else {

            setStudents(old => [
                ...old,
                {
                    ...student,
                    id: Date.now()
                }
            ]);

            alert("Student registered successfully!");
        }

        return true;
    }


    // EDIT STUDENT

    function editStudent(student) {

        setEditingStudent(student);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }


    // DELETE STUDENT

    function deleteStudent(id) {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this student?"
        );

        if (confirmDelete) {

            setStudents(old =>
                old.filter(s => s.id !== id)
            );

            if (editingStudent?.id === id) {
                setEditingStudent(null);
            }

        }
    }


    // SEARCH AND FILTER STUDENTS

    let filteredStudents = students.filter(student => {

        const query = search.toLowerCase();

        const matchesSearch =
            student.name.toLowerCase().includes(query) ||
            student.rollNo.toLowerCase().includes(query) ||
            student.email.toLowerCase().includes(query) ||
            student.course.toLowerCase().includes(query);

        const matchesCourse =
            courseFilter === "All" ||
            student.course === courseFilter;

        return matchesSearch && matchesCourse;

    });


    // SORT STUDENTS

    filteredStudents = [...filteredStudents].sort((a, b) => {

        if (sortOrder === "name") {
            return a.name.localeCompare(b.name);
        }

        return a.rollNo.localeCompare(b.rollNo);

    });


    // EXPORT STUDENT DATA TO CSV

    function exportCSV() {

        if (students.length === 0) {
            alert("No student records to export!");
            return;
        }

        const columns = [
            "Name",
            "Roll Number",
            "Email",
            "Phone",
            "Gender",
            "Department",
            "Academic Year"
        ];

        const rows = students.map(s => [
            s.name,
            s.rollNo,
            s.email,
            s.phone,
            s.gender,
            s.course,
            s.year
        ]);

        const csv = [columns, ...rows]
            .map(row =>
                row.map(value =>
                    '"' + String(value).replace(/"/g, '""') + '"'
                ).join(",")
            )
            .join("\n");

        const blob = new Blob(
            ["\uFEFF" + csv],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "Student_Records.csv";

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);
    }


    // MAIN USER INTERFACE

    return (

        <main className="container">

            <header>
                <h1>Student Management System</h1>
                <p>
                    Smart Student Registration and Management Dashboard
                </p>
            </header>


            {/* DASHBOARD */}

            <Dashboard students={students} />


            {/* REGISTRATION */}

            <StudentForm
                onAdd={saveStudent}
                editingStudent={editingStudent}
                onCancel={() => setEditingStudent(null)}
            />


            {/* SEARCH AND FILTER */}

            <section className="card">

                <h2>Manage Student Records</h2>

                <div className="toolbar">

                    <input
                        type="text"
                        placeholder="Search by name, roll number, email or department..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />

                    <select
                        value={courseFilter}
                        onChange={e => setCourseFilter(e.target.value)}
                    >
                        <option value="All">All Departments</option>

                        {[...new Set(
                            students.map(s => s.course)
                        )].sort().map(course => (

                            <option key={course} value={course}>
                                {course}
                            </option>

                        ))}

                    </select>

                    <select
                        value={sortOrder}
                        onChange={e => setSortOrder(e.target.value)}
                    >
                        <option value="name">Sort by Name</option>
                        <option value="roll">Sort by Roll Number</option>
                    </select>

                    <button
                        className="export-btn"
                        onClick={exportCSV}
                    >
                        Download CSV
                    </button>

                </div>

                <p className="count">
                    Showing {filteredStudents.length} of {students.length} students
                </p>

            </section>


            {/* STUDENT DETAILS */}

            <StudentTable
                students={filteredStudents}
                onEdit={editStudent}
                onDelete={deleteStudent}
            />


            <footer>
                <p>
                    Student Management System | Developed using React.js
                </p>
            </footer>

        </main>

    );
}


// ==================================
// 5. RENDER REACT APPLICATION
// ==================================

const root = ReactDOM.createRoot(
    document.getElementById("root")
);

root.render(<App />);
