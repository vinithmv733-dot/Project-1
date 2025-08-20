export default function Skills() {
    const skills = ["React", "JavaScript", "HTML", "CSS", "Node.js"];
  
    return (
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-2">Skills</h2>
        <ul className="list-disc list-inside">
          {skills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
      </section>
    );
  }
  