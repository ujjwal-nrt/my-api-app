import React from "react";
import DemoApiCall from "./pages/DemoComponent";

function App() {
  return (
    <div style={{ padding: 30, fontFamily: "sans-serif" }}>
      <h5>API Payload & Response Demo</h5>
      <p>Click the button below to send data to an API and see the response.</p>

=      <DemoApiCall />
    </div>
  );
}

export default App;
