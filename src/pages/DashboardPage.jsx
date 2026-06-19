import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import feedbackService from "../service/FeedbackService";

const DashboardPage = () => {
  const navigate = useNavigate();

  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [isEdit, setIsEdit] = useState(false);

  const [formData, setFormData] = useState({
    subject: "",
    message: "",
  });

  useEffect(() => {
    loadFeedback();
  }, []);

  const loadFeedback = async () => {
    try {
      const data = await feedbackService.getFeedback();

      if (typeof data === "object") {
        setFeedback(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  const handleAddClick = () => {
    setIsEdit(false);

    setFormData({
      subject: "",
      message: "",
    });

    setShowForm(true);
  };

  const handleEditClick = () => {
    if (!feedback) return;

    setIsEdit(true);

    setFormData({
      subject: feedback.subject,
      message: feedback.message,
    });

    setShowForm(true);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEdit) {
        const updated =
          await feedbackService.updateFeedback(
            formData.subject,
            formData.message
          );

        setFeedback(updated);

        alert("Feedback Updated Successfully");
      } else {
        const saved =
          await feedbackService.addFeedback(
            formData.subject,
            formData.message
          );

        setFeedback(saved);

        alert("Feedback Added Successfully");
      }

      setShowForm(false);

    } catch (error) {
      console.error(error);
      alert("Operation Failed");
    }
  };

  return (
    <div className="container mt-5">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Feedback Dashboard</h2>

        <button
          className="btn btn-danger"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      {/* Buttons */}
      <div className="row">

        <div className="col-md-6 mb-3">
          <button
            className="btn btn-primary w-100"
            onClick={handleAddClick}
            disabled={feedback !== null}
          >
            Add Feedback
          </button>
        </div>

        <div className="col-md-6 mb-3">
          <button
            className="btn btn-warning w-100"
            onClick={handleEditClick}
            disabled={!feedback}
          >
            Edit Feedback
          </button>
        </div>

      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="card mt-3 shadow">
          <div className="card-body">

            <h4 className="mb-3">
              {isEdit
                ? "Update Feedback"
                : "Add Feedback"}
            </h4>

            <form onSubmit={handleSubmit}>

              <div className="mb-3">
                <label className="form-label">
                  Subject
                </label>

                <input
                  type="text"
                  className="form-control"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Message
                </label>

                <textarea
                  className="form-control"
                  rows="4"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-success"
              >
                {isEdit
                  ? "Update Feedback"
                  : "Submit Feedback"}
              </button>

            </form>
          </div>
        </div>
      )}

      {/* Feedback Details */}
      <div className="card mt-4 shadow">
        <div className="card-body">

          <h4>Your Feedback</h4>

          {loading ? (
            <p>Loading...</p>
          ) : feedback ? (
            <table className="table table-bordered mt-3">
              <tbody>

                <tr>
                  <th>ID</th>
                  <td>{feedback.id}</td>
                </tr>

                <tr>
                  <th>Subject</th>
                  <td>{feedback.subject}</td>
                </tr>

                <tr>
                  <th>Message</th>
                  <td>{feedback.message}</td>
                </tr>

                <tr>
                  <th>Date</th>
                  <td>{feedback.createdDate}</td>
                </tr>

              </tbody>
            </table>
          ) : (
            <div className="alert alert-info mt-3">
              No Feedback Submitted Yet
            </div>
          )}

        </div>
      </div>

    </div>
  );
};

export default DashboardPage;