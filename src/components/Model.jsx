import React, { useState, useEffect } from "react";

const Modal = ({ isOpen, onClose, title, description, tag, id, onSave }) => {
  const [titles, setTitle] = useState(title);
  const [descriptions, setDescription] = useState(description);
  const [tags, setTag] = useState(tag);

  // Add this useEffect to update fields when props change
  useEffect(() => {
    setTitle(title);
    setDescription(description);
    setTag(tag);
  }, [title, description, tag, isOpen]);

  const handleSave = () => {
    if (!titles.trim() || !descriptions.trim()) {
      alert("Title and Description cannot be empty!");
      return;
    }
    onSave({
      id,
      title: titles,
      description: descriptions,
      tag: tags,
    });
    onClose(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md flex flex-col gap-4 animate-fade-in">
        <h2 className="text-2xl font-bold text-[#6C63FF] mb-2 text-center">
          Edit Todo
        </h2>
        <input
          className="border-2 w-full text-black rounded-xl p-2 focus:outline-none focus:border-[#6C63FF] transition"
          type="text"
          value={titles}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
        />
        <textarea
          className="border-2 w-full text-black rounded-xl p-2 focus:outline-none focus:border-[#6C63FF] transition"
          value={descriptions}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
        ></textarea>
        <input
          className="border-2 w-full text-black rounded-xl p-2 focus:outline-none focus:border-[#6C63FF] transition"
          type="text"
          value={tags}
          onChange={(e) => setTag(e.target.value)}
          placeholder="Tag"
          maxLength={10}
        />
        <div className="flex justify-end gap-3 mt-2">
          <button
            className="bg-gray-300 text-black px-4 py-2 rounded-xl font-semibold hover:bg-gray-400 transition"
            onClick={() => onClose(false)}
          >
            Cancel
          </button>
          <button
            className="bg-[#6C63FF] text-white px-4 py-2 rounded-xl font-semibold shadow hover:bg-[#5548c8] transition"
            onClick={handleSave}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;