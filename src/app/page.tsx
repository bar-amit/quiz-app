"use client";

import { AppShell } from "@/components/AppShell";
import { QuestionPanel } from "@/components/QuestionPanel";
import { SubjectPanel } from "@/components/SubjectPanel";
import { useQuestions } from "@/hooks/useQuestions";
import { useSubjects } from "@/hooks/useSubjects";

export default function Home() {
  const {
    subjects,
    activeSubject,
    activeSubjectId,
    subjectForm,
    editingSubjectId,
    setActiveSubjectId,
    setSubjectForm,
    submitSubject,
    editSubject,
    removeSubject,
    resetSubjectForm
  } = useSubjects();

  const {
    questions,
    questionForm,
    editingQuestionId,
    loadingQuestions,
    setQuestionForm,
    submitQuestion,
    editQuestion,
    removeQuestion,
    resetQuestionForm
  } = useQuestions(activeSubjectId);

  return (
    <AppShell>
      <SubjectPanel
        subjects={subjects}
        activeSubjectId={activeSubjectId}
        subjectForm={subjectForm}
        editingSubjectId={editingSubjectId}
        onSelectSubject={setActiveSubjectId}
        onSubjectFormChange={setSubjectForm}
        onSubmit={submitSubject}
        onEdit={editSubject}
        onDelete={removeSubject}
        onCancel={resetSubjectForm}
      />

      <QuestionPanel
        activeSubject={activeSubject}
        questions={questions}
        questionForm={questionForm}
        editingQuestionId={editingQuestionId}
        loadingQuestions={loadingQuestions}
        onQuestionFormChange={setQuestionForm}
        onSubmit={submitQuestion}
        onEdit={editQuestion}
        onDelete={removeQuestion}
        onCancel={resetQuestionForm}
      />
    </AppShell>
  );
}
