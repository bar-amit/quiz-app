"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Subject,
  createSubject,
  updateSubject,
  deleteSubject,
  watchSubjects
} from "@/lib/db";

const emptySubject = { name: "", description: "" };

export function useSubjects() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [activeSubjectId, setActiveSubjectId] = useState<string | null>(null);
  const [subjectForm, setSubjectForm] = useState(emptySubject);
  const [editingSubjectId, setEditingSubjectId] = useState<string | null>(null);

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

  const activeSubject = useMemo(
    () => subjects.find((subject) => subject.id === activeSubjectId) ?? null,
    [subjects, activeSubjectId]
  );

  async function submitSubject() {
    if (!subjectForm.name.trim()) return;

    if (editingSubjectId) {
      await updateSubject(editingSubjectId, subjectForm);
    } else {
      await createSubject(subjectForm);
    }

    setSubjectForm(emptySubject);
    setEditingSubjectId(null);
  }

  function editSubject(subject: Subject) {
    setEditingSubjectId(subject.id);
    setSubjectForm({
      name: subject.name,
      description: subject.description || ""
    });
  }

  async function removeSubject(subject: Subject) {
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

  return {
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
  };
}
