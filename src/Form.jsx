import React, { useState } from 'react';

export default function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const submitButton = (e) => {
    e.preventDefault();
    if (!name || !email) {
      alert("Ensure that both Name and Email are filled!");
      return;
    }
    alert("Successfully Filled Form!");
  };

  return (
    <div>
      <form onSubmit={submitButton}>
        <input
          type="text"
          placeholder="Enter Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter Your Email Id"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
