"use client";

import { Question, Subject } from "@/lib/db";

type QuestionPanelProps = {
  activeSubject: Subject | null;
  questions: Question[];
  questionForm: {
    prompt: string;
    answer: string;
    guidance: string;
    material: string;
  };
  editingQuestionId: string | null;
  loadingQuestions: boolean;
  onQuestionFormChange: (payload: {
    prompt: string;
    answer: string;
    guidance: string;
    material: string;
  }) => void;
  onSubmit: () => void;
  onEdit: (question: Question) => void;
  onDelete: (question: Question) => void;
  onCancel: () => void;
};

export function QuestionPanel({
  activeSubject,
  questions,
  questionForm,
  editingQuestionId,
  loadingQuestions,
  onQuestionFormChange,
  onSubmit,
  onEdit,
  onDelete,
  onCancel
}: QuestionPanelProps) {
  return (
    <div className="panel">
      <h2>{activeSubject ? `${activeSubject.name} Questions` : "Questions"}</h2>

      {!activeSubject ? (
        <div className="card">
          <strong>Select a subject</strong>
          <small>Pick a subject from the left to view questions.</small>
        </div>
      ) : (
        <>
          <form
            className="form-grid"
            onSubmit={(event) => {
              event.preventDefault();
              onSubmit();
            }}
          >
            <input
              type="text"
              placeholder="Question prompt"
              value={questionForm.prompt}
              onChange={(event) =>
                onQuestionFormChange({
                  ...questionForm,
                  prompt: event.target.value
                })
              }
            />
            <textarea
              placeholder="Answer (optional)"
              value={questionForm.answer}
              onChange={(event) =>
                onQuestionFormChange({
                  ...questionForm,
                  answer: event.target.value
                })
              }
            />
            <textarea
              placeholder="Guidance / hint"
              value={questionForm.guidance}
              onChange={(event) =>
                onQuestionFormChange({
                  ...questionForm,
                  guidance: event.target.value
                })
              }
            />
            <textarea
              placeholder="Supporting material or references"
              value={questionForm.material}
              onChange={(event) =>
                onQuestionFormChange({
                  ...questionForm,
                  material: event.target.value
                })
              }
            />
            <div className="card-actions">
              <button type="submit">
                {editingQuestionId ? "Update question" : "Add question"}
              </button>
              {editingQuestionId ? (
                <button type="button" className="secondary" onClick={onCancel}>
                  Cancel
                </button>
              ) : null}
            </div>
            <p className="helper">
              Answers can be left blank now and filled in later while studying.
            </p>
          </form>

          <div className="list" style={{ marginTop: 18 }}>
            {loadingQuestions ? (
              <div className="card">
                <strong>Loading questions...</strong>
              </div>
            ) : null}
            {!loadingQuestions && !questions.length ? (
              <div className="card">
                <strong>No questions yet</strong>
                <small>Add prompts, then attach guidance material.</small>
              </div>
            ) : null}

            {questions.map((question) => (
              <div key={question.id} className="card">
                <div className="badge">
                  {question.answer?.trim() ? "Answer ready" : "Answer pending"}
                </div>
                <div>
                  <strong>{question.prompt}</strong>
                  <small>
                    {question.answer?.trim()
                      ? question.answer
                      : "Add the answer when you're ready."}
                  </small>
                </div>
                <div className="question-meta">
                  <div>
                    <strong>Guidance</strong>
                    <p className="helper">
                      {question.guidance?.trim()
                        ? question.guidance
                        : "Add hints or reminders for future you."}
                    </p>
                  </div>
                  <div>
                    <strong>Material</strong>
                    <p className="helper">
                      {question.material?.trim()
                        ? question.material
                        : "Attach links, notes, or textbook pointers."}
                    </p>
                  </div>
                </div>
                <div className="card-actions">
                  <button
                    type="button"
                    className="secondary"
                    onClick={() => onEdit(question)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="ghost"
                    onClick={() => onDelete(question)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
