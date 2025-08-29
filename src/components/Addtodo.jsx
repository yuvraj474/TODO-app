import React, { useState } from "react";
import Header from "./Header";
import { useNavigate } from "react-router";
import Footer from "./Footer";

const Addtodo = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tag, setTag] = useState("");
  const [success, setSuccess] = useState(""); // Success message state
  const navigate = useNavigate();

  const saveTodo = () => {
    if (!title.trim() || !description.trim()) {
      alert("Title and Description cannot be empty!");
      return;
    }

    let prevData = localStorage.getItem("todoData");
    const parsedData = JSON.parse(prevData) || [];
    const saveData = [
      {
        title: title,
        description: description,
        tag: tag,
        id: +new Date(),
      },
      ...parsedData,
    ];
    localStorage.setItem("todoData", JSON.stringify(saveData));
    setSuccess("Todo added successfully!"); // Set success message
    setTimeout(() => setSuccess(""), 2000); // Hide after 2 seconds
    setTimeout(()=>navigate("/all-to-do"),1000) ; // Agar message dekhna hai toh navigate ko thoda delay rakhna pdega
  };
  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-[#CC6CE7] via-white to-[#6ce4de] flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <h1 className="text-center text-3xl font-bold text-[#6C63FF] mb-6">
            Add Todo
          </h1>
          {success && (
            <div className="text-green-600 text-center font-semibold mb-4">
              {success}
            </div>
          )}
          <input
            className="border-2 w-full text-black rounded-2xl p-2 mb-4 focus:outline-none focus:border-[#6C63FF] transition"
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            className="mt-2 w-full border-2 text-black rounded-2xl p-2 mb-4 focus:outline-none focus:border-[#6C63FF] transition"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
          <input
            className="border-2 w-full text-black rounded-2xl p-2 mb-6 focus:outline-none focus:border-[#6C63FF] transition"
            type="text"
            placeholder="Tags"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            maxLength={10}
          />
          <div className="text-center">
            <button
              className="bg-[#6C63FF] text-white font-semibold px-6 py-2 rounded-3xl shadow hover:bg-[#5548c8] transition"
              onClick={saveTodo}
            >
              Add Task
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Addtodo;
