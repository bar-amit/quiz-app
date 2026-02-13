import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  orderBy
} from "firebase/firestore";
import { db } from "./firebase";

export type Subject = {
  id: string;
  name: string;
  description?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
};

export type Question = {
  id: string;
  prompt: string;
  answer?: string | null;
  guidance?: string;
  material?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
};

export const subjectsCollection = collection(db, "subjects");

export function subjectsQuery() {
  return query(subjectsCollection, orderBy("createdAt", "desc"));
}

export async function createSubject(payload: {
  name: string;
  description?: string;
}) {
  return addDoc(subjectsCollection, {
    name: payload.name.trim(),
    description: payload.description?.trim() || "",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
}

export async function updateSubject(subjectId: string, payload: {
  name: string;
  description?: string;
}) {
  const ref = doc(db, "subjects", subjectId);
  return updateDoc(ref, {
    name: payload.name.trim(),
    description: payload.description?.trim() || "",
    updatedAt: serverTimestamp()
  });
}

export async function deleteSubject(subjectId: string) {
  return deleteDoc(doc(db, "subjects", subjectId));
}

export function questionsCollection(subjectId: string) {
  return collection(db, "subjects", subjectId, "questions");
}

export function questionsQuery(subjectId: string) {
  return query(questionsCollection(subjectId), orderBy("createdAt", "desc"));
}

export async function createQuestion(subjectId: string, payload: {
  prompt: string;
  answer?: string | null;
  guidance?: string;
  material?: string;
}) {
  return addDoc(questionsCollection(subjectId), {
    prompt: payload.prompt.trim(),
    answer: payload.answer?.trim() || "",
    guidance: payload.guidance?.trim() || "",
    material: payload.material?.trim() || "",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
}

export async function updateQuestion(subjectId: string, questionId: string, payload: {
  prompt: string;
  answer?: string | null;
  guidance?: string;
  material?: string;
}) {
  return updateDoc(doc(db, "subjects", subjectId, "questions", questionId), {
    prompt: payload.prompt.trim(),
    answer: payload.answer?.trim() || "",
    guidance: payload.guidance?.trim() || "",
    material: payload.material?.trim() || "",
    updatedAt: serverTimestamp()
  });
}

export async function deleteQuestion(subjectId: string, questionId: string) {
  return deleteDoc(doc(db, "subjects", subjectId, "questions", questionId));
}

export async function getSubject(subjectId: string) {
  return getDoc(doc(db, "subjects", subjectId));
}

export function watchSubjects(callback: (subjects: Subject[]) => void) {
  return onSnapshot(subjectsQuery(), (snap) => {
    const subjects: Subject[] = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<Subject, "id">)
    }));
    callback(subjects);
  });
}

export function watchQuestions(subjectId: string, callback: (questions: Question[]) => void) {
  return onSnapshot(questionsQuery(subjectId), (snap) => {
    const questions: Question[] = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<Question, "id">)
    }));
    callback(questions);
  });
}
