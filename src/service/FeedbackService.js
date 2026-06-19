import { api } from "./AuthService";

const feedbackService = {

  // Get Logged In User Feedback
  getFeedback: async () => {
    try {
      const response = await api.get("/feedback");
      return response.data;
    } catch (error) {
      console.error("Failed to fetch feedback", error);
      throw error;
    }
  },

  // Add Feedback
  addFeedback: async (subject, message) => {
    try {
      const response = await api.post("/feedback/add", {
        subject,
        message,
      });

      return response.data;
    } catch (error) {
      console.error("Failed to add feedback", error);
      throw error;
    }
  },

  // Update Feedback
  updateFeedback: async (subject, message) => {
    try {
      const response = await api.put("/feedback/update", {
        subject,
        message,
      });

      return response.data;
    } catch (error) {
      console.error("Failed to update feedback", error);
      throw error;
    }
  },
};

export default feedbackService;