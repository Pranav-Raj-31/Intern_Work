import { useEffect, useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import './Useredit.css';
import Sidebar from "./Sidebar";

function Useredit() {
  const [user, setUser] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = fetch("https://novaoffice.novasoftwares.com/service.aspx?ApiVer=1&Devid=online&AppId=NV01&Lat=0&Lng=0&Control=useredit&data={%22UserId%22:12}").then(res => res.json());
    const fetchDept = fetch("https://novaoffice.novasoftwares.com/service.aspx?ApiVer=1&Devid=online&AppId=NV01&Lat=0&Lng=0&Control=departments&data={%22UserId%22:12}").then(res => res.json());
    const fetchRole = fetch("https://novaoffice.novasoftwares.com/service.aspx?ApiVer=1&Devid=online&AppId=NV01&Lat=0&Lng=0&Control=userrolls&data={%22UserId%22:12}").then(res => res.json());

    Promise.all([fetchUser, fetchDept, fetchRole])
      .then(([userData, deptData, roleData]) => {
        setUser(userData[0]);
        setDepartments(deptData);
        setRoles(roleData);
        setLoading(false);
      })
      .catch(err => {
        console.error("API error:", err);
        setLoading(false);
      });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (e) => {
    const { name, value } = e.target;
    setUser(prev => ({ ...prev, [name]: Number(value) }));
  };

  return (
    <div style={{display:"flex"}}><Sidebar/>
    <div className="futuristic-bg py-5">
      <div className="container">
        <div className="glass-card p-4 shadow-lg">
          <h2 className="text-center mb-4 futuristic-text">NOVA DASHBOARD</h2>
          {loading ? (
            <div className="alert alert-info">Loading...</div>
          ) : user ? (
            <form className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Employee</label>
                <input type="text" className="form-control" name="EmpId" value={user.EmpId || ''} onChange={handleChange} />
              </div>
              <div className="col-md-6">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" name="EMAIL" value={user.EMAIL || ''} onChange={handleChange} />
              </div>
              <div className="col-md-6">
                <label className="form-label">Phone No.</label>
                <input type="text" className="form-control" name="PHONE" value={user.PHONE || ''} onChange={handleChange} />
              </div>
              <div className="col-md-6">
                <label className="form-label">Username</label>
                <input type="text" className="form-control" name="USERNAME" value={user.USERNAME || ''} onChange={handleChange} />
              </div>
              <div className="col-md-6">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-control" name="userfullname" value={user.userfullname || ''} onChange={handleChange} />
              </div>
              <div className="col-md-6">
                <label className="form-label">Department</label>
                <select className="form-select" name="DeptId" value={user.DeptId || ''} onChange={handleSelectChange}>
                  {departments.map(dept => (
                    <option key={dept.DeptId} value={dept.DeptId}>{dept.DeptName}</option>
                  ))}
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">Roll ID</label>
                <input type="text" className="form-control" name="RollId" value={user.RollId || ''} onChange={handleSelectChange} />
              </div>
              <div className="col-md-6">
                <label className="form-label">Mobile No.</label>
                <input type="text" className="form-control" name="MOBILE" value={user.MOBILE || ''} onChange={handleChange} />
              </div>
              <div className="col-md-6">
                <label className="form-label">Active</label>
                <select className="form-select" name="Active" value={user.Active} onChange={(e) => setUser({ ...user, Active: e.target.value === '1' ? 1 : 0 })}>
                  <option value="1">Yes</option>
                  <option value="0">No</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">Start Link</label>
                <input type="text" className="form-control" name="StartLink" value={user.StartLink || ''} onChange={handleChange} />
              </div>
              <div className="col-md-6">
                <label className="form-label">Profile Picture</label>
                <div className="d-flex align-items-center">
                  <img src={user.ImageUrl} alt="Profile" className="rounded-circle futuristic-avatar" />
                </div>
              </div>
            </form>
          ) : (
            <div className="alert alert-danger">User not found</div>
          )}
        </div>
      </div>
    </div>
    </div>
  );
}

export default Useredit;
