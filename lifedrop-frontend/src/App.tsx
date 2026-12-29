import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./components/Home";
import Donors from "./components/Donors";
import Bloodbank from "./components/Bloodbank";
import Request from "./components/Request";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/donors" element={<Donors />} />

        <Route path="/bloodbank" element={<Bloodbank />} />

        <Route path="/request" element={<Request />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;