import { useEffect, useState } from "react";
import adminService from "../service/AdminService";

const AdminDashboard = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadFeedbacks();
  }, []);

  const loadFeedbacks = async () => {
    try {
      const data =
        await adminService.getAllFeedbacks();

      setFeedbacks(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleEdit = (feedback) => {
    setEditingId(feedback.id);
    setSubject(feedback.subject);
    setMessage(feedback.message);
  };

  const handleUpdate = async () => {
    try {
      await adminService.updateFeedback(
        editingId,
        subject,
        message
      );

      alert("Feedback Updated");

      setEditingId(null);
      setSubject("");
      setMessage("");

      loadFeedbacks();

    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Delete this feedback?"
    );

    if (!confirmDelete) return;

    try {
      await adminService.deleteFeedback(id);

      alert("Feedback Deleted");

      loadFeedbacks();

    } catch (error) {
      console.error(error);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "/login";
  };

  return (
    <div className="container mt-4">

      {/* Header */}

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>
          Admin Dashboard
        </h2>

        <button
          className="btn btn-danger"
          onClick={logout}
        >
          Logout
        </button>
      </div>

      {/* Edit Form */}

      {editingId && (
        <div className="card shadow mb-4">
          <div className="card-body">

            <h4>Edit Feedback</h4>

            <input
              type="text"
              className="form-control mb-3"
              value={subject}
              onChange={(e) =>
                setSubject(e.target.value)
              }
              placeholder="Subject"
            />

            <textarea
              className="form-control mb-3"
              rows="4"
              value={message}
              onChange={(e) =>
                setMessage(e.target.value)
              }
              placeholder="Message"
            />

            <button
              className="btn btn-success"
              onClick={handleUpdate}
            >
              Update Feedback
            </button>
          </div>
        </div>
      )}

      {/* Feedback Table */}

      <div className="card shadow">
        <div className="card-body">

          <h4 className="mb-3">
            All User Feedbacks
          </h4>

          <table className="table table-bordered table-striped">

            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Subject</th>
                <th>Message</th>
                <th>User</th>
                <th>Date</th>
                <th width="180">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>

              {feedbacks.length > 0 ? (
                feedbacks.map((feedback) => (
                  <tr key={feedback.id}>
                    <td>{feedback.id}</td>

                    <td>
                      {feedback.subject}
                    </td>

                    <td>
                      {feedback.message}
                    </td>

                    <td>
                      {feedback.user?.email}
                    </td>

                    <td>
                      {feedback.createdDate}
                    </td>

                    <td>

                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() =>
                          handleEdit(feedback)
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          handleDelete(
                            feedback.id
                          )
                        }
                      >
                        Delete
                      </button>

                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center"
                  >
                    No Feedback Found
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;