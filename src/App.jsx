import { BrowserRouter, NavLink, Route, Routes, useParams } from "react-router-dom";

import "./App.css";

import UseMemoExample from "./components/UseMemoExample";
import Customer from "./components/Customer";
import ReflexGame from "./components/ReflexGame";

function Home() {
    return <main>Home</main>;
}

function App() {
    return (
        <BrowserRouter>
            <header>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/useMemo">UseMemo</NavLink>
                <NavLink to="/customer/John">UseParams</NavLink>
                <NavLink to="/reflex">Reflex Game</NavLink>
            </header>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/useMemo" element={<UseMemoExample />} />
                <Route path="/customer/:name" element={<Customer />} />
                <Route path="/reflex" element={<ReflexGame />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
