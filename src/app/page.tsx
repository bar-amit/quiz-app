"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Subject,
  Question,
  createSubject,
  updateSubject,
  deleteSubject,
  createQuestion,
  updateQuestion,
  deleteQuestion,
  watchSubjects,
  watchQuestions
} from "@/lib/db";

const emptySubject = { name: "", description: "" };
const emptyQuestion = { prompt: "", answer: "", guidance: "", material: "" };

export default function Home() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [activeSubjectId, setActiveSubjectId] = useState<string | null>(null);
  const [subjectForm, setSubjectForm] = useState(emptySubject);
  const [editingSubjectId, setEditingSubjectId] = useState<string | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [questionForm, setQuestionForm] = useState(emptyQuestion);
  const [editingQuestionId, setEditingQuestionId] = useState<string | null>(null);
  const [loadingQuestions, setLoadingQuestions] = useState(false);

  useEffect(() => {
    const unsubscribe = watchSubjects((data) => {
      setSubjects(data);
      if (!activeSubjectId && data.length) {
        setActiveSubjectId(data[0].id);
      }
      if (activeSubjectId && !data.find((item) => item.id === activeSubjectId)) {
        setActiveSubjectId(data[0]?.id ?? null);
      }
    });

    return () => unsubscribe();
  }, [activeSubjectId]);

  useEffect(() => {
    if (!activeSubjectId) {
      setQuestions([]);
      return;
    }

    setLoadingQuestions(true);
    const unsubscribe = watchQuestions(activeSubjectId, (data) => {
      setQuestions(data);
      setLoadingQuestions(false);
    });

    return () => unsubscribe();
  }, [activeSubjectId]);

  const activeSubject = useMemo(
    () => subjects.find((subject) => subject.id === activeSubjectId) ?? null,
    [subjects, activeSubjectId]
  );

  async function handleSubjectSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!subjectForm.name.trim()) return;

    if (editingSubjectId) {
      await updateSubject(editingSubjectId, subjectForm);
    } else {
      await createSubject(subjectForm);
    }

    setSubjectForm(emptySubject);
    setEditingSubjectId(null);
  }

  async function handleSubjectEdit(subject: Subject) {
    setEditingSubjectId(subject.id);
    setSubjectForm({
      name: subject.name,
      description: subject.description || ""
    });
  }

  async function handleSubjectDelete(subject: Subject) {
    const confirmDelete = window.confirm(
      `Delete ${subject.name} and all its questions?`
    );
    if (!confirmDelete) return;

    await deleteSubject(subject.id);
  }

  function resetSubjectForm() {
    setSubjectForm(emptySubject);
    setEditingSubjectId(null);
  }

  async function handleQuestionSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!activeSubjectId) return;
    if (!questionForm.prompt.trim()) return;

    if (editingQuestionId) {
      await updateQuestion(activeSubjectId, editingQuestionId, questionForm);
    } else {
      await createQuestion(activeSubjectId, questionForm);
    }

    setQuestionForm(emptyQuestion);
    setEditingQuestionId(null);
  }

  function handleQuestionEdit(question: Question) {
    setEditingQuestionId(question.id);
    setQuestionForm({
      prompt: question.prompt,
      answer: question.answer || "",
      guidance: question.guidance || "",
      material: question.material || ""
    });
  }

  async function handleQuestionDelete(question: Question) {
    if (!activeSubjectId) return;
    const confirmDelete = window.confirm("Delete this question?");
    if (!confirmDelete) return;

    await deleteQuestion(activeSubjectId, question.id);
  }

  function resetQuestionForm() {
    setQuestionForm(emptyQuestion);
    setEditingQuestionId(null);
  }

  return (
    <main>
      <section className="hero">
        <h1>Study Quiz Builder</h1>
        <p className="tagline">
          Build subject libraries, add questions with optional answers, and keep
          guidance materials close to the prompts you are studying.
        </p>
      </section>

      <section className="app-shell">
        <div className="panel-grid">
          <div className="panel">
            <h2>Subjects</h2>
            <form className="form-grid" onSubmit={handleSubjectSubmit}>
              <input
                type="text"
                placeholder="Subject name"
                value={subjectForm.name}
                onChange={(event) =>
                  setSubjectForm({
                    ...subjectForm,
                    name: event.target.value
                  })
                }
              />
              <textarea
                placeholder="Short description (optional)"
                value={subjectForm.description}
                onChange={(event) =>
                  setSubjectForm({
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
                  <button type="button" className="secondary" onClick={resetSubjectForm}>
                    Cancel
                  </button>
                ) : null}
              </div>
              <p className="helper">
                Subjects are the containers for all your questions and guidance
                notes.
              </p>
            </form>

            <div className="list" style={{ marginTop: 18 }}>
              {subjects.map((subject) => (
                <div
                  key={subject.id}
                  className={`card ${
                    subject.id === activeSubjectId ? "active" : ""
                  }`}
                >
                  <div onClick={() => setActiveSubjectId(subject.id)}>
                    <strong>{subject.name}</strong>
                    <small>{subject.description || "No description yet."}</small>
                  </div>
                  <div className="card-actions">
                    <button
                      type="button"
                      className="secondary"
                      onClick={() => handleSubjectEdit(subject)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="ghost"
                      onClick={() => handleSubjectDelete(subject)}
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

          <div className="panel">
            <h2>
              {activeSubject
                ? `${activeSubject.name} Questions`
                : "Questions"}
            </h2>

            {!activeSubject ? (
              <div className="card">
                <strong>Select a subject</strong>
                <small>Pick a subject from the left to view questions.</small>
              </div>
            ) : (
              <>
                <form className="form-grid" onSubmit={handleQuestionSubmit}>
                  <input
                    type="text"
                    placeholder="Question prompt"
                    value={questionForm.prompt}
                    onChange={(event) =>
                      setQuestionForm({
                        ...questionForm,
                        prompt: event.target.value
                      })
                    }
                  />
                  <textarea
                    placeholder="Answer (optional)"
                    value={questionForm.answer}
                    onChange={(event) =>
                      setQuestionForm({
                        ...questionForm,
                        answer: event.target.value
                      })
                    }
                  />
                  <textarea
                    placeholder="Guidance / hint"
                    value={questionForm.guidance}
                    onChange={(event) =>
                      setQuestionForm({
                        ...questionForm,
                        guidance: event.target.value
                      })
                    }
                  />
                  <textarea
                    placeholder="Supporting material or references"
                    value={questionForm.material}
                    onChange={(event) =>
                      setQuestionForm({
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
                      <button
                        type="button"
                        className="secondary"
                        onClick={resetQuestionForm}
                      >
                        Cancel
                      </button>
                    ) : null}
                  </div>
                  <p className="helper">
                    Answers can be left blank now and filled in later while
                    studying.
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
                          onClick={() => handleQuestionEdit(question)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="ghost"
                          onClick={() => handleQuestionDelete(question)}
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
        </div>
      </section>
    </main>
  );
}
