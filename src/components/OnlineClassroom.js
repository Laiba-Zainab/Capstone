import { useState } from "react";

function OnlineClassroom() {
  const [meetingId, setMeetingId] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleJoinMeeting = () => {
    if (!meetingId.trim() || !password.trim()) {
      setMessage("Please enter both Zoom Meeting ID and Password.");
      return;
    }

    setMessage(`Ready to join Zoom meeting: ${meetingId}`);
  };

  return (
    <section className="online-classroom">
      <h2>Online Classroom</h2>

      <p>
        Enter your Zoom meeting details to join your online class.
      </p>

      <div className="form-group">
        <label htmlFor="meetingId">Zoom Meeting ID</label>

        <input
          id="meetingId"
          type="text"
          value={meetingId}
          onChange={(e) => setMeetingId(e.target.value)}
          placeholder="Enter Zoom Meeting ID"
        />
      </div>

      <div className="form-group">
        <label htmlFor="password">Meeting Password</label>

        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter Meeting Password"
        />
      </div>

      <button onClick={handleJoinMeeting}>
        Join Zoom Meeting
      </button>

      {message && (
        <p role="status" aria-live="polite">
          {message}
        </p>
      )}
    </section>
  );
}

export default OnlineClassroom;