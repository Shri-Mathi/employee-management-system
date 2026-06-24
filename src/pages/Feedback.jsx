import { useState } from "react";
import "../styles/Feedback.css";

function Feedback() {
    const [feedback, setFeedback] = useState({
        employee: "",
        message: "",
        rating: ""
    });

    const handleChange = (e) => {
        setFeedback({
            ...feedback,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Feedback Submitted!");
        console.log(feedback);
    };

    return (
        <div className="feedback-container">
            <h2>Employee Feedback</h2>

            <form className="feedback-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="employee"
                    placeholder="Employee Name"
                    onChange={handleChange}
                />

                <textarea
                    name="message"
                    placeholder="Write feedback..."
                    rows="6"
                    onChange={handleChange}
                ></textarea>

                <select name="rating" onChange={handleChange}>
                    <option value="">Select Rating</option>
                    <option>Excellent</option>
                    <option>Good</option>
                    <option>Average</option>
                    <option>Poor</option>
                </select>

                <button type="submit">Submit Feedback</button>
            </form>
        </div>
    );
}

export default Feedback;