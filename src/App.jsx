import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import TopBar from "./components/TopBar";
import Home from "./pages/Home";
import Screen from "./pages/Screen";
import './App.css'


export default function App() {
  const [lang, setLang] = useState("en");

  return (
    <BrowserRouter>
      <TopBar lang={lang} setLang={setLang} />

      <Routes>
        <Route path="/" element={<Home lang={lang} />} />
        <Route path="/screen/:id" element={<Screen lang={lang} />} />
      </Routes>
    </BrowserRouter>
  );
}
