import React, { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "./Sidebar";
import "./Student.css";

const Student = () => {
  const [students, setStudents] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    StudentId: "",
    StudentName: "",
    EmailId: "",
    DepartmentId: "",
  });
  const [isEditing, setIsEditing] = useState(false);
  const commonParams = {
    ApiVer: 1,
    Devid: "online",
    AppId: "NV01",
    Lat: 0,
    Lng: 0,
    Control: "students",
  };

  const commonParams2 = {
    ApiVer: 1,
    Devid: "online",
    AppId: "NV01",
    Lat: 0,
    Lng: 0,
    Control: "studentadd",
    Data: "{'a': 'b'}",
  };

  const commonParams3 = {
    ApiVer: 1,
    Devid: "online",
    AppId: "NV01",
    Lat: 0,
    Lng: 0,
    Control: "studentupdate",
  };

  const commonParams4 = {
    ApiVer: 1,
    Devid: "online",
    AppId: "NV01",
    Lat: 0,
    Lng: 0,
    Control: "studentdelete",
  };

  const fetchStudents = async () => {
    try {
      const res = await axios.post(
        "https://novaoffice.novasoftwares.com/service.aspx",
        new URLSearchParams({
          ...commonParams,
          Action: "List",
        })
      );

      const data =
        res.data.students ||
        res.data.Data ||
        res.data.Students ||
        res.data ||
        [];

      setStudents(data);
    } catch (err) {
      console.error("Fetch students failed", err);
    }
  };

  const fetchDepartment = async () => {
    try {
      const res = await fetch(
        "https://novaoffice.novasoftwares.com/service.aspx?ApiVer=1&Devid=online&AppId=NV01&Lat=0&Lng=0&Control=departments"
      );
      const deptData = await res.json();
      setDepartments(Array.isArray(deptData) ? deptData : deptData.data || []);
    } catch (err) {
      console.error("Fetch departments failed", err);
    }
  };

  useEffect(() => {
    fetchStudents();
    fetchDepartment();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let payload;

      if (isEditing) {
        const updateData = {
          StudentId: form.StudentId,
          StudentName: form.StudentName,
          EmailId: form.EmailId,
          DepartmentId: form.DepartmentId,
        };

        payload = new URLSearchParams({
          ...commonParams3,
          Action: "Update",
          Data: JSON.stringify(updateData),
        });

        await axios.post(
          "https://novaoffice.novasoftwares.com/service.aspx",
          payload.toString(),
          {
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
          }
        );
      } else {
        commonParams2.Data = JSON.stringify({
          StudentName: form.StudentName,
          EmailId: form.EmailId,
          DepartmentId: form.DepartmentId,
        });

        payload = new URLSearchParams({
          ...commonParams2,
        });

        await axios.post(
          "https://novaoffice.novasoftwares.com/service.aspx",
          payload.toString(),
          {
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
          }
        );
      }

      fetchStudents();
      setForm({
        StudentId: "",
        StudentName: "",
        EmailId: "",
        DepartmentId: "",
      });
      setIsEditing(false);
      setShowForm(false); // Close the modal
    } catch (error) {
      console.error("Error submitting student:", error);
    }
  };

  const handleEdit = (student) => {
    setForm({
      StudentId: student.StudentId,
      StudentName: student.StudentName,
      EmailId: student.EmailId,
      DepartmentId: student.DepartmentId,
    });

    setIsEditing(true);
    setShowForm(true); // Show modal on edit
  };

  const handleDelete = async (studentId) => {
    if (!window.confirm("Are you sure you want to delete this student?"))
      return;

    try {
      const deleteData = { StudentId: studentId };

      const payload = new URLSearchParams({
        ...commonParams4,
        Data: JSON.stringify(deleteData),
      });

      await axios.post(
        "https://novaoffice.novasoftwares.com/service.aspx",
        payload.toString(),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      );

      if (form.StudentId === studentId) {
        setForm({
          StudentId: "",
          StudentName: "",
          EmailId: "",
          DepartmentId: "",
        });
        setIsEditing(false);
      }

      fetchStudents();
      setShowForm(false); // Close the modal after delete
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  return (
    <div style={{ display: "flex" }}>
      {/* <Sidebar /> */}
      <div className="container mt-4">
        {/* Bootstrap Modal */}
       <div
         className={`modal fade ${showForm ? "show" : ""}`}
         style={{ display: showForm ? "block" : "none" }}
         tabIndex="-1"
         role="dialog"
         aria-labelledby="studentModalLabel"
         aria-hidden={!showForm}
       >

          <div className="modal-dialog" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="studentModalLabel">
                  {isEditing ? "Edit Student" : "Add Student"}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => {
                    setShowForm(false);
                    setForm({
                      StudentId: "",
                      StudentName: "",
                      EmailId: "",
                      DepartmentId: "",
                    });
                    setIsEditing(false);
                  }}
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleSubmit} className="row g-3">
                  <div className="col-12">
                    <input
                      type="text"
                      name="StudentName"
                      placeholder="Student Name"
                      className="form-control"
                      value={form.StudentName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-12">
                    <input
                      type="email"
                      name="EmailId"
                      placeholder="Email ID"
                      className="form-control"
                      value={form.EmailId}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-12">
                    <select
                      name="DepartmentId"
                      className="form-control"
                      value={form.DepartmentId}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Department</option>
                      {departments.map((dept) => (
                        <option key={dept.DeptId} value={dept.DeptId}>
                          {dept.DeptName}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-12 d-flex gap-2">
                    <button type="submit" className="btn btn-primary w-100">
                      {isEditing ? "Update" : "Add"}
                    </button>
                    {isEditing && (
                      <button
                        type="button"
                        className="btn btn-danger w-100"
                        onClick={() => handleDelete(form.StudentId)}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
        {/* Modal backdrop */}
        {showForm && <div className="modal-backdrop fade show"></div>}

        <h4>Student List</h4>
        <table className="table table-bordered table-hover mt-3">
          <thead className="table-dark">
            <tr>
              <th>Student Id</th>
              <th>Student Name</th>
              <th>Email ID</th>
              <th>Department ID</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.length > 0 ? (
              students.map((student) => (
                <tr key={student.StudentId}>
                  <td>{student.StudentId}</td>
                  <td>{student.StudentName}</td>
                  <td>{student.EmailId}</td>
                  <td>{student.DepartmentId}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-warning"
                      onClick={() => handleEdit(student)}
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center">
                  No students found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <button
          className="add-student-button"
          onClick={() => {
            setForm({
              StudentId: "",
              StudentName: "",
              EmailId: "",
              DepartmentId: "",
            });
            setIsEditing(false);
            setShowForm(true);
          }}
        >
          +
        </button>
      </div>
    </div>
  );
};

export default Student;