"use client";

import { Subject } from "@/lib/db";

type SubjectPanelProps = {
  subjects: Subject[];
  activeSubjectId: string | null;
  subjectForm: { name: string; description: string };
  editingSubjectId: string | null;
  onSelectSubject: (id: string) => void;
  onSubjectFormChange: (payload: { name: string; description: string }) => void;
  onSubmit: () => void;
  onEdit: (subject: Subject) => void;
  onDelete: (subject: Subject) => void;
  onCancel: () => void;
};

export function SubjectPanel({
  subjects,
  activeSubjectId,
  subjectForm,
  editingSubjectId,
  onSelectSubject,
  onSubjectFormChange,
  onSubmit,
  onEdit,
  onDelete,
  onCancel
}: SubjectPanelProps) {
  return (
    <div className="panel">
      <h2>Subjects</h2>
      <form
        className="form-grid"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        <input
          type="text"
          placeholder="Subject name"
          value={subjectForm.name}
          onChange={(event) =>
            onSubjectFormChange({
              ...subjectForm,
              name: event.target.value
            })
          }
        />
        <textarea
          placeholder="Short description (optional)"
          value={subjectForm.description}
          onChange={(event) =>
            onSubjectFormChange({
              ...subjectForm,
              description: event.target.value
            })
          }
        />
        <div className="card-actions">
          <button type="submit">
            {editingSubjectId ? "Update subject" : "Add subject"}
          </button>
          {editingSubjectId ? (
            <button type="button" className="secondary" onClick={onCancel}>
              Cancel
            </button>
          ) : null}
        </div>
        <p className="helper">
          Subjects are the containers for all your questions and guidance notes.
        </p>
      </form>

      <div className="list" style={{ marginTop: 18 }}>
        {subjects.map((subject) => (
          <div
            key={subject.id}
            className={`card ${subject.id === activeSubjectId ? "active" : ""}`}
          >
            <div onClick={() => onSelectSubject(subject.id)}>
              <strong>{subject.name}</strong>
              <small>{subject.description || "No description yet."}</small>
            </div>
            <div className="card-actions">
              <button
                type="button"
                className="secondary"
                onClick={() => onEdit(subject)}
              >
                Edit
              </button>
              <button
                type="button"
                className="ghost"
                onClick={() => onDelete(subject)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
        {!subjects.length ? (
          <div className="card">
            <strong>No subjects yet</strong>
            <small>Create your first subject to start building.</small>
          </div>
        ) : null}
      </div>
    </div>
  );
}
