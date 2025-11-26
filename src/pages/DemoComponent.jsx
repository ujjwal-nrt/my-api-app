import React, { useState } from "react";
import axios from "axios";

function DemoApiCall() {
  const [responseData, setResponseData] = useState(null);

  const handleSendData = async () => {
    const payload = {
       title: "New Product",
        price: 100.5,
        description: "Demo product",
        image: "https://i.pravatar.cc",
        category: "electronic"
    };

    try {
      const res = await axios.post("https://fakestoreapi.com/products", payload);

      console.log("API Response:", res.data);
      setResponseData(res.data); // store response
    } catch (error) {
      console.error("API Error:", error);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Demo API Call</h2>
      <button onClick={handleSendData}>Send Payload to API</button>

      {responseData && (
        <div style={{ marginTop: 20 }}>
          <h3>Response from API:</h3>
          {/* <pre>{JSON.stringify(responseData, null, 2)}</pre> */}
          <div className="resdata">
            <h3>{responseData.title}</h3>
            <p>RS{responseData.price}</p>
            <p>{responseData.description}</p>
            <p>{responseData.category}</p>
            {/* <p>{responseData.rating.rate}</p> */}
          </div>
        </div>
      )}
    </div>
  );
}

export default DemoApiCall;
