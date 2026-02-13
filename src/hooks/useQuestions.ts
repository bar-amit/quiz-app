"use client";

import { useEffect, useState } from "react";
import {
  Question,
  createQuestion,
  updateQuestion,
  deleteQuestion,
  watchQuestions
} from "@/lib/db";

const emptyQuestion = { prompt: "", answer: "", guidance: "", material: "" };

export function useQuestions(subjectId: string | null) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [questionForm, setQuestionForm] = useState(emptyQuestion);
  const [editingQuestionId, setEditingQuestionId] = useState<string | null>(null);
  const [loadingQuestions, setLoadingQuestions] = useState(false);

  useEffect(() => {
    if (!subjectId) {
      setQuestions([]);
      return;
    }

    setLoadingQuestions(true);
    const unsubscribe = watchQuestions(subjectId, (data) => {
      setQuestions(data);
      setLoadingQuestions(false);
    });

    return () => unsubscribe();
  }, [subjectId]);

  async function submitQuestion() {
    if (!subjectId) return;
    if (!questionForm.prompt.trim()) return;

    if (editingQuestionId) {
      await updateQuestion(subjectId, editingQuestionId, questionForm);
    } else {
      await createQuestion(subjectId, questionForm);
    }

    setQuestionForm(emptyQuestion);
    setEditingQuestionId(null);
  }

  function editQuestion(question: Question) {
    setEditingQuestionId(question.id);
    setQuestionForm({
      prompt: question.prompt,
      answer: question.answer || "",
      guidance: question.guidance || "",
      material: question.material || ""
    });
  }

  async function removeQuestion(question: Question) {
    if (!subjectId) return;
    const confirmDelete = window.confirm("Delete this question?");
    if (!confirmDelete) return;

    await deleteQuestion(subjectId, question.id);
  }

  function resetQuestionForm() {
    setQuestionForm(emptyQuestion);
    setEditingQuestionId(null);
  }

  return {
    questions,
    questionForm,
    editingQuestionId,
    loadingQuestions,
    setQuestionForm,
    submitQuestion,
    editQuestion,
    removeQuestion,
    resetQuestionForm
  };
}
