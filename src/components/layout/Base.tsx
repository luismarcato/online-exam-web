import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export default function Base() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
    </div>
  );
}

