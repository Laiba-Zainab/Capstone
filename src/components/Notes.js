function Notes() {
  const subjects = [
    {
      name: "Mathematics",
      description: "Algebra, geometry, trigonometry and calculus notes.",
    },
    {
      name: "Science",
      description: "Physics, chemistry and biology study notes.",
    },
    {
      name: "History",
      description: "Important historical events and civilizations.",
    },
    {
      name: "English",
      description: "Grammar, literature, essays and poetry notes.",
    },
    {
      name: "Urdu",
      description: "Urdu literature, poetry and language notes.",
    },
    {
      name: "Social Studies",
      description: "Society, politics, economics and globalization.",
    },
  ];

  return (
    <section
      className="notes-section"
      aria-labelledby="notes-heading"
    >
      <h2 id="notes-heading">Study Notes</h2>

      <p>
        Select a subject to access your study notes and resources.
      </p>

      <div className="notes-grid">
        {subjects.map((subject) => (
          <article className="note-card" key={subject.name}>
            <h3>{subject.name}</h3>

            <p>{subject.description}</p>

            <button type="button">
              View Notes
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Notes;