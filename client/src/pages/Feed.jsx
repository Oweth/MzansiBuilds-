import { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../firebase/config";
import ProjectCard from "../components/ProjectCard";

export default function Feed() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "projects"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snapshot) => {
      setProjects(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return unsub;
  }, []);

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-black mb-1">Live Feed</h1>
      <p className="text-gray-500 text-sm mb-6">See what developers are building right now</p>

      {loading && <p className="text-gray-400 text-sm">Loading...</p>}

      <div className="flex flex-col gap-4">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
        {!loading && projects.length === 0 && (
          <p className="text-gray-400 text-sm">No projects yet. Be the first to post!</p>
        )}
      </div>
    </div>
  );
}