import React, { useState } from "react";
import Header from "./Header";
import Tododisplaycard from "./Tododisplaycard";
import Modal from "./Model";
import Footer from "./Footer";

const Alltodo = () => {
  const prevData = localStorage.getItem("todoData");
  const parsedData = JSON.parse(prevData) || [];
  const [displayData, setDisplayData] = useState(parsedData || []);
  const [modelOpen, setModelOpen] = useState(false);
  const [modelData, setModelData] = useState({});

  const editbtn = (todo) => {
    setModelData(todo);
    setModelOpen(true);
  };

  // 🔹 yeh function update karega data ko
  const handleSave = (updatedTodo) => {
    const newData = displayData.map((item) =>
      item.id === updatedTodo.id ? updatedTodo : item
    );
    setDisplayData(newData);
    localStorage.setItem("todoData", JSON.stringify(newData));
    setModelOpen(false); // modal close
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-[#6ce4de] via-white to-[#f8fafc] py-10 px-4">
        <h1 className="text-3xl font-bold text-center text-[#22223b] mb-8">
          All Todos
        </h1>
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {displayData.length === 0 ? (
            <div className="col-span-3 text-center text-xl text-gray-500 py-20">
              No todos found. Add your first task!
            </div>
          ) : (
            displayData.map((d) => (
              <div
                key={d.id}
                className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-start hover:scale-105 transition-transform duration-300 text-black animate-fade-in"
              >
                <Tododisplaycard
                  title={d.title}
                  description={d.description}
                  tag={d.tag}
                />
                <div className="flex gap-3 mt-4 self-end">
                  <button
                    className="bg-[#6ce4de] text-[#22223b] px-4 py-2 rounded-lg font-semibold shadow hover:bg-[#48b9a7] transition hover:scale-105"
                    onClick={() => editbtn(d)}
                  >
                    Edit
                  </button>
                  <button
                    className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold shadow hover:bg-red-600 transition hover:scale-105"
                    onClick={() => {
                      const filteredData = displayData.filter((e) => e.id !== d.id);
                      setDisplayData(filteredData);
                      localStorage.setItem("todoData", JSON.stringify(filteredData));
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <Modal
        isOpen={modelOpen}
        onClose={setModelOpen}
        id={modelData?.id}
        title={modelData?.title}
        description={modelData?.description}
        tag={modelData?.tag}
        onSave={handleSave}   // 🔹 ye line add kiya
      />
      <Footer />
    </>
  );
};

export default Alltodo;