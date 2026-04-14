import { useState, useEffect } from "react";
import { collection, addDoc, onSnapshot, query, where, orderBy, serverTimestamp, doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase/config";
import { useAuth } from "../context/AuthContext";

export default function MyProjects() {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [stage, setStage] = useState("ideation");
  const [supportRequired, setSupportRequired] = useState("");
  const [milestone, setMilestone] = useState("");
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const q = query(
      collection(db, "projects"),
      where("userId", "==", user.uid),
      orderBy("createdAt", "desc")
    );
    const unsub = onSnapshot(q, (snapshot) => {
      setProjects(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return unsub;
  }, [user]);

  const handleAddProject = async (e) => {
    e.preventDefault();
    await addDoc(collection(db, "projects"), {
      title,
      description,
      stage,
      supportRequired,
      userId: user.uid,
      userName: user.displayName,
      isCompleted: false,
      createdAt: serverTimestamp(),
    });
    setTitle(""); setDescription(""); setStage("ideation");
    setSupportRequired(""); setShowForm(false);
  };

  const handleAddMilestone = async (projectId) => {
    if (!milestone.trim()) return;
    await addDoc(collection(db, "projects", projectId, "milestones"), {
      description: milestone,
      achievedAt: serverTimestamp(),
    });
    setMilestone("");
  };

  const handleComplete = async (projectId) => {
    await updateDoc(doc(db, "projects", projectId), { isCompleted: true });
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-black">My Projects</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-green-600 hover:bg-green-700 text-white text-sm px-4 py-2 rounded transition"
        >
          {showForm ? "Cancel" : "+ New Project"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAddProject} className="border border-gray-200 rounded-lg p-5 mb-6 flex flex-col gap-3 bg-white">
          <input
            type="text" placeholder="Project title" value={title}
            onChange={(e) => setTitle(e.target.value)} required
            className="border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-green-500"
          />
          <textarea
            placeholder="What are you building?" value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-green-500"
            rows={3}
          />
          <select
            value={stage} onChange={(e) => setStage(e.target.value)}
            className="border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-green-500"
          >
            <option value="ideation">Ideation</option>
            <option value="building">Building</option>
            <option value="launched">Launched</option>
          </select>
          <input
            type="text" placeholder="Support required (optional)" value={supportRequired}
            onChange={(e) => setSupportRequired(e.target.value)}
            className="border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:border-green-500"
          />
          <button type="submit" className="bg-green-600 text-white py-2 rounded text-sm hover:bg-green-700 transition">
            Add Project
          </button>
        </form>
      )}

      <div className="flex flex-col gap-4">
        {projects.map((project) => (
          <div key={project.id} className="border border-gray-200 rounded-lg p-5 bg-white">
            <div className="flex justify-between items-start mb-2">
              <h2 className="font-semibold text-black">{project.title}</h2>
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">{project.stage}</span>
            </div>
            <p className="text-sm text-gray-500 mb-4">{project.description}</p>

            <div className="flex gap-2 mb-3">
              <input
                type="text" placeholder="Add milestone..." value={milestone}
                onChange={(e) => setMilestone(e.target.value)}
                className="flex-1 border border-gray-200 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-green-500"
              />
              <button
                onClick={() => handleAddMilestone(project.id)}
                className="bg-black text-white text-xs px-3 py-1.5 rounded hover:bg-gray-800 transition"
              >
                Add
              </button>
            </div>

            {!project.isCompleted && (
              <button
                onClick={() => handleComplete(project.id)}
                className="text-xs text-green-600 hover:underline"
              >
                Mark as completed ✓
              </button>
            )}
            {project.isCompleted && (
              <span className="text-xs text-green-600 font-medium">✓ Completed</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}