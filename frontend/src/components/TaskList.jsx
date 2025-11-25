export default function TaskList({ tasks, updateTask, deleteTask }) {
  return (
    <>
      {tasks.map((t) => (
        <div key={t._id} style={{ marginBottom: "15px" }}>
          <h3>{t.title}</h3>
          <p>{t.description}</p>

         

          <button onClick={() => deleteTask(t._id)}>
            Delete
          </button>

          <button onClick={() => {
            const updatedTitle = prompt("Enter new title:", t.title);
            const updatedDescription = prompt("Enter new description:", t.description);

            if (updatedTitle !== null && updatedDescription !== null) {
              updateTask(t._id, {
                title: updatedTitle,
                description: updatedDescription
              });
            }
          }}>
            Edit
          </button>
        </div>
      ))}
    </>
  );
}
