
import { useEffect, useState } from "react";

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/students`)
      .then((response) => response.json())
      .then((data) => setStudents(data))
      .catch((error) => console.error("API Error:", error))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1>Students</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        students.map((student) => (
          <p key={student.id}>
            {student.name} - {student.email}
          </p>
        ))
      )}
    </div>
  );
}

export default App;
