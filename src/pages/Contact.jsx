import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [issue, setIssue] = useState("");

  const handleSubmit = () => {
    if (!name || !email || !issue) {
      alert("Please fill all fields");
      return;
    }

    const newIssue = {
      name,
      email,
      issue,
      date: new Date().toLocaleString()
    };

    // 🔥 store in localStorage (like sending to system)
    const existing = JSON.parse(localStorage.getItem("issues")) || [];
    const updated = [...existing, newIssue];
    localStorage.setItem("issues", JSON.stringify(updated));

    alert("Your issue has been submitted!");

    // reset form
    setName("");
    setEmail("");
    setIssue("");
  };

  return (
    <div>
      <h2>Feedback</h2>

      <div className="card" style={{ maxWidth: "500px" }}>
        <input
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={input}
        />

        <input
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={input}
        />

        <textarea
          placeholder="Describe your issue"
          value={issue}
          onChange={(e) => setIssue(e.target.value)}
          style={{ ...input, height: "100px" }}
        />

        <button onClick={handleSubmit} style={btn}>
          Submit
        </button>
      </div>
    </div>
  );
}

const input = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc"
};

const btn = {
  padding: "10px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

export default Contact;