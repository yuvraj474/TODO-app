import { Link } from "react-router";
import Header from "./components/Header";
import Footer from "./components/Footer";

const App = () => {
  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-[#1e293b] via-[#f1f5f9] to-[#38bdf8] flex flex-col items-center justify-center">
        <div className="bg-[#f1f5f9] rounded-3xl shadow-2xl p-12 w-full max-w-2xl flex flex-col items-center">
          <h2 className="text-center text-[#0ea5e9] text-6xl font-extrabold mb-8 tracking-wide">
            WELCOME!
          </h2>
          <Link
            to={"/add-to-do"}
            className="mb-6 w-full text-center text-2xl font-semibold text-white bg-[#0ea5e9] rounded-xl py-4 px-8 hover:bg-[#0369a1] transition"
          >
            Click here to add a task
          </Link>
          <Link
            to={"/all-to-do"}
            className="w-full text-center text-2xl font-semibold text-white bg-[#38bdf8] rounded-xl py-4 px-8 hover:bg-[#0ea5e9] transition"
          >
            Click here to show all tasks
          </Link>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default App;