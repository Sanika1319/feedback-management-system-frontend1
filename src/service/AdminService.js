import { api } from "./AuthService";

const adminService = {

  // Get All Feedbacks
  getAllFeedbacks: async () => {
    try {
      const response = await api.get(
        "/admin/feedback/get"
      );

      return response.data;

    } catch (error) {
      console.error(
        "Failed to fetch feedbacks",
        error
      );

      throw error;
    }
  },

  // Get Feedback By Id
  getFeedbackById: async (id) => {
    try {
      const response = await api.get(
        `/admin/feedback/${id}`
      );

      return response.data;

    } catch (error) {
      console.error(
        "Failed to fetch feedback",
        error
      );

      throw error;
    }
  },

  // Update Feedback
  updateFeedback: async (
    id,
    subject,
    message
  ) => {
    try {
      const response = await api.put(
        `/admin/feedback/${id}`,
        {
          subject,
          message,
        }
      );

      return response.data;

    } catch (error) {
      console.error(
        "Failed to update feedback",
        error
      );

      throw error;
    }
  },

  // Delete Feedback
  deleteFeedback: async (id) => {
    try {
      const response = await api.delete(
        `/admin/feedback/${id}`
      );

      return response.data;

    } catch (error) {
      console.error(
        "Failed to delete feedback",
        error
      );

      throw error;
    }
  },
};

export default adminService;