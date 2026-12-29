
import { createBug } from "../Services/Api";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { validateBug } from "../validateBug";
import "./CreateBug.css";

function CreateBug() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    project: "",
    description: "",
    priority: "Medium",
    severity: "Minor",
    assignedTo: "",
    environment: "",
    stepsToReproduce: "",
    expectedResult: "",
    actualResult: "",
    screenshot: "",
  });

  // Image ko chhota karke text (data URL) me badalta hai
  const handleScreenshot = async (e) => {
    const input = e.target;
    const file = input.files[0];
    let screenshot = "";

    if (file) {
      try {
        const image = await createImageBitmap(file);
        const scale = Math.min(1, 1280 / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        const context = canvas.getContext("2d");
        context.fillStyle = "white";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        screenshot = canvas.toDataURL("image/jpeg", 0.7);
      } catch {
        alert("Please choose a PNG or JPG image.");
        input.value = "";
      }
    }

    setFormData((previous) => ({ ...previous, screenshot }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

      const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateBug(formData);
    if (validationError) {
      alert(validationError);
      return;
    }
    try {
      await createBug(formData);
      alert("Bug created successfully!");
      navigate("/bugs");
    } catch (error) {
      alert(error.message);
    }
  };
  const handleReset = () => {
    setFormData({
      title: "",
      project: "",
      description: "",
      priority: "Medium",
      severity: "Minor",
      assignedTo: "",
      environment: "",
      stepsToReproduce: "",
      expectedResult: "",
      actualResult: "",
      screenshot: "",
    });
    document.getElementById("screenshot").value = "";
  };

  return (
    <div className="create-bug-page">

      <div className="create-bug-heading">
        <div>
          <h1>Create New Bug</h1>
          <p>Report a new issue and provide all necessary details.</p>
        </div>
      </div>

      <form className="bug-form" onSubmit={handleSubmit}>

        <div className="form-section">
          <h2>Basic Information</h2>

          <div className="form-grid">

            <div className="form-group full-width">
              <label>Bug Title *</label>
              <input
                type="text"
                name="title"
                placeholder="Enter bug title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Project *</label>
              <select
                name="project"
                value={formData.project}
                onChange={handleChange}
                required
              >
                <option value="">Select Project</option>
                <option value="Bug Tracker">Bug Tracker</option>
                <option value="E-commerce">E-commerce</option>
                <option value="Portfolio">Portfolio</option>
              </select>
            </div>

            <div className="form-group">
              <label>Environment</label>
              <input
                type="text"
                name="environment"
                placeholder="e.g. Chrome, Windows 11"
                value={formData.environment}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Priority *</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>

            <div className="form-group">
              <label>Severity *</label>
              <select
                name="severity"
                value={formData.severity}
                onChange={handleChange}
              >
                <option value="Minor">Minor</option>
                <option value="Moderate">Moderate</option>
                <option value="Major">Major</option>
                <option value="Critical">Critical</option>
              </select>
            </div>

            <div className="form-group">
              <label>Assign To</label>
              <select
                name="assignedTo"
                value={formData.assignedTo}
                onChange={handleChange}
              >
                <option value="">Select Developer</option>
                <option value="Rahul">Rahul</option>
                <option value="Priya">Priya</option>
                <option value="Aman">Aman</option>
              </select>
            </div>

          </div>
        </div>

        <div className="form-section">
          <h2>Bug Description</h2>

          <div className="form-group">
            <label>Description *</label>
            <textarea
              name="description"
              placeholder="Explain what happened..."
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Steps to Reproduce *</label>
            <textarea
              name="stepsToReproduce"
              placeholder={"1. Open the login page\n2. Enter credentials\n3. Click Login"}
              value={formData.stepsToReproduce}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-section">
          <h2>Expected and Actual Results</h2>

          <div className="form-group">
            <label>Expected Result *</label>
            <textarea
              name="expectedResult"
              placeholder="What should happen?"
              value={formData.expectedResult}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Actual Result *</label>
            <textarea
              name="actualResult"
              placeholder="What actually happened?"
              value={formData.actualResult}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-section">
          <h2>Screenshot</h2>

          <div className="form-group">
            <label htmlFor="screenshot">Upload Screenshot (optional)</label>
            <input
              id="screenshot"
              type="file"
              accept="image/*"
              onChange={handleScreenshot}
            />
            {formData.screenshot && (
              <img
                src={formData.screenshot}
                alt="Screenshot preview"
                style={{ maxWidth: "300px", borderRadius: "8px" }}
              />
            )}
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="reset-btn"
            onClick={handleReset}
          >
            Reset
          </button>

          <button type="submit" className="submit-bug-btn">
            {/* console.log("Sending:", formData); */}
            Create Bug
          </button>
        </div>

            
      </form>
    </div>
  );
}

export default CreateBug;
