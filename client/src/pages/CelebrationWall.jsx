import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where, orderBy } from "firebase/firestore";
import { db } from "../firebase/config";

export default function CelebrationWall() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "projects"),
      where("isCompleted", "==", true),
      orderBy("createdAt", "desc")
    );
    const unsub = onSnapshot(q, (snapshot) => {
      setProjects(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return unsub;
  }, []);

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-black mb-1">Celebration Wall</h1>
      <p className="text-gray-500 text-sm mb-6">Developers who built in public and shipped 🎉</p>

      <div className="grid grid-cols-1 gap-4">
        {projects.map((project) => (
          <div key={project.id} className="bg-black text-white rounded-lg p-5">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-green-400 text-lg">🏆</span>
              <h2 className="font-semibold text-white">{project.title}</h2>
            </div>
            <p className="text-gray-400 text-xs">by {project.userName}</p>
            <p className="text-gray-300 text-sm mt-2">{project.description}</p>
          </div>
        ))}
        {projects.length === 0 && (
          <p className="text-gray-400 text-sm">No completed projects yet. Be the first to ship!</p>
        )}
      </div>
    </div>
  );
}