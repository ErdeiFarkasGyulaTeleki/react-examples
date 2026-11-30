import { BrowserRouter, NavLink, Route, Routes, useParams } from "react-router-dom";

import "./App.css";

import UseMemoExample from "./components/UseMemoExample";
import Customer from "./components/Customer";

function Home() {
    return <main>Home</main>;
}

function App() {
    return (
        <BrowserRouter>
            <header>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/useMemo">UseMemo</NavLink>
            </header>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/useMemo" element={<UseMemoExample />} />
                <Route path="/customer/:name" element={<Customer />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
