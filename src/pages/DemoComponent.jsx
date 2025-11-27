import React, { useState } from "react";
import axios from "axios";

function DemoApiCall() {
  const [form, setForm] = useState({
    title: "",
    price: "",
    description: "",
    image: "",
    category: ""
  });

  const [responseData, setResponseData] = useState(null);

  // handle input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSendData = async () => {
    try {
      const payload = {
        title: form.title,
        price: parseFloat(form.price),
        description: form.description,
        image: form.image,
        category: form.category,
      };

      const res = await axios.post("https://fakestoreapi.com/products", payload);

      console.log("API Response:", res.data);
      setResponseData(res.data);
    } catch (error) {
      console.error("API Error:", error);
    }
  };

  return (
    <div>
      <h2>Demo API Call (Dynamic Payload)</h2>

      {/* Dynamic Inputs */}
      <input
        type="text"
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
      /><br />

      <input
        type="number"
        name="price"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
      /><br />

      <input
        type="text"
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
      /><br />

      <input
        type="text"
        name="image"
        placeholder="Image URL"
        value={form.image}
        onChange={handleChange}
      /><br />

      <input
        type="text"
        name="category"
        placeholder="Category"
        value={form.category}
        onChange={handleChange}
      /><br /><br />

      <button onClick={handleSendData}>Send Dynamic Payload</button>

      {/* Show API Response */}
      {responseData && (
        <div style={{ marginTop: 20 }}>
          <h3>Response:</h3>
          <pre>{JSON.stringify(responseData, null, 2)}</pre>

          <div className="resdata">
            <h3>{responseData.title}</h3>
            <p>₹{responseData.price}</p>
            <p>{responseData.description}</p>
            <p>{responseData.category}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default DemoApiCall;
