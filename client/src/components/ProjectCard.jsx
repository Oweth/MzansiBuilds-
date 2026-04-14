import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config";
import { useAuth } from "../context/AuthContext";

export default function ProjectCard({ project }) {
  const { user } = useAuth();
  const [comment, setComment] = useState("");
  const [showComments, setShowComments] = useState(false);

  const handleComment = async (isCollab = false) => {
    if (!comment.trim()) return;
    await addDoc(collection(db, "projects", project.id, "comments"), {
      content: comment,
      userId: user.uid,
      userName: user.displayName,
      isCollabRequest: isCollab,
      createdAt: serverTimestamp(),
    });
    setComment("");
  };

  const stageColors = {
    ideation: "bg-yellow-100 text-yellow-700",
    building: "bg-blue-100 text-blue-700",
    launched: "bg-green-100 text-green-700",
  };

  return (
    <div className="border border-gray-200 rounded-lg p-5 bg-white shadow-sm">
      <div className="flex items-start justify-between mb-2">
        <div>
          <h2 className="font-semibold text-black text-lg">{project.title}</h2>
          <p className="text-xs text-gray-400">by {project.userName}</p>
        </div>
        <span className={`text-xs px-2 py-1 rounded-full font-medium ${stageColors[project.stage] || "bg-gray-100 text-gray-600"}`}>
          {project.stage}
        </span>
      </div>

      <p className="text-gray-600 text-sm mb-3">{project.description}</p>

      {project.supportRequired && (
        <p className="text-xs text-green-700 bg-green-50 px-3 py-1.5 rounded mb-3">
          Support needed: {project.supportRequired}
        </p>
      )}

      <button
        onClick={() => setShowComments(!showComments)}
        className="text-xs text-gray-500 hover:text-green-600 transition"
      >
        {showComments ? "Hide comments" : "Comment / Raise hand"}
      </button>

      {showComments && (
        <div className="mt-3 flex flex-col gap-2">
          <input
            type="text"
            placeholder="Write a comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-green-500"
          />
          <div className="flex gap-2">
            <button
              onClick={() => handleComment(false)}
              className="text-xs bg-black text-white px-3 py-1.5 rounded hover:bg-gray-800 transition"
            >
              Comment
            </button>
            <button
              onClick={() => handleComment(true)}
              className="text-xs bg-green-600 text-white px-3 py-1.5 rounded hover:bg-green-700 transition"
            >
              Raise hand to collaborate
            </button>
          </div>
        </div>
      )}
    </div>
  );
}