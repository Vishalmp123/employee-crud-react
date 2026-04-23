import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000/employees/";

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [form, setForm] = useState({
    name: "",age: "",email: "",designation: "",picture: null,
  });

  // FETCH
  const fetchEmployees = async () => {
    const res = await axios.get(API);
    setEmployees(res.data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // OPEN ADD
  const openAdd = () => {
    setEditing(null);
    setForm({
      name: "",age: "",email: "",designation: "",picture: null,
    });
    setShowModal(true);
  };

  // OPEN EDIT
  const openEdit = (emp) => {
    setEditing(emp);
    setForm({
      name: emp.name,
      age: emp.age,
      email: emp.email,
      designation: emp.designation,
      picture: null,
    });
    setShowModal(true);
  };

  // HANDLE INPUT
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "picture") {
      setForm({ ...form, picture: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  // SUBMIT
  const handleSubmit = async () => {
    const formData = new FormData();

    formData.append("name", form.name);
    formData.append("age", form.age);
    formData.append("email", form.email);
    formData.append("designation", form.designation);

    if (form.picture) {
      formData.append("picture", form.picture);
    }

    if (editing) {
      await axios.patch(API + editing.id + "/", formData, {
        headers: { "Content-Type": "multipart/form-data", },
      });;
    } else {
      await axios.post(API, formData);
    }

    setShowModal(false);
    fetchEmployees();
  };

  // DELETE
  const handleDelete = async (id) => {
    await axios.delete(API + id + "/");
    fetchEmployees();
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Employee Details</h2>

      <button className="btn btn-primary mb-3" onClick={openAdd}>
        Add Employee
      </button>

      {/* TABLE */}
      <table className="table table-bordered table-striped">
        <thead className="table-secondary">
          <tr>
            <th>Name</th>
            <th>Image</th>
            <th>Age</th>
            <th>Email</th>
            <th>Designation</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.name}</td>
              <td>
                {emp.picture && (
                  <img src={emp.picture} height={"150px"} width={"250px"} alt="emp" />
                )}
              </td>
              <td>{emp.age}</td>
              <td>{emp.email}</td>
              <td>{emp.designation}</td>
              <td>
                <button className="btn btn-warning btn-sm me-2" onClick={() => openEdit(emp)}>Edit</button>

                <button className="btn btn-info btn-sm me-2" onClick={() => setViewing(emp)} >View  </button>

                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(emp.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* MODAL */}
      {showModal && (
        <div className="modal show fade d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title">
                  {editing ? "Edit Employee" : "Add Employee"}
                </h5>
                <button
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>

              <div className="modal-body">
                <input name="name" className="form-control mb-2" placeholder="Name" value={form.name} onChange={handleChange}/>
                <input name="age" className="form-control mb-2" placeholder="Age" value={form.age} onChange={handleChange}/>

                <input name="email" className="form-control mb-2" placeholder="Email" value={form.email} onChange={handleChange}/>

                <input name="designation" className="form-control mb-2" placeholder="Designation" value={form.designation} onChange={handleChange}/>

                <input type="file" name="picture" className="form-control" onChange={handleChange}/>
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  className="btn btn-success"
                  onClick={handleSubmit}
                >
                  Save
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
      {viewing && (
        <div className="modal show fade d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title">Employee Details</h5>
                <button
                  className="btn-close"
                  onClick={() => setViewing(null)}
                ></button>
              </div>

              <div className="modal-body text-center">

                {viewing.picture && ( <img src={viewing.picture} alt="emp" height={"150px"} width={"250px"} className="mb-3 rounded"/>
                )}

                <p><strong>Name:</strong> {viewing.name}</p>
                <p><strong>Age:</strong> {viewing.age}</p>
                <p><strong>Email:</strong> {viewing.email}</p>
                <p><strong>Designation:</strong> {viewing.designation}</p>

              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setViewing(null)}
                >
                  Close
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}