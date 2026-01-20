export * from "./lessons";
export * from "./units";
export * from "./sections";
export * from "./types";
export * from "./files"
export * from "./sectionResources"
export * from "./questions"
export * from "./answers"
export * from "./classes"
export * from "./teacherStudents"
export * from "./questionBank"
export * from "./questionBankCategory"
export * from "./assignments"
export * from "./assignmentSections"
export * from "./assignmentQuestions"
export * from "./assignmentAnswers"

export function qs<T extends Record<string, unknown>>(params?: T) {
  if (!params) return "";

  const sp = new URLSearchParams();

  Object.entries(params).forEach(([k, v]) => {
    if (v === undefined || v === null || v === "") return;

    if (Array.isArray(v)) {
      v.forEach((item) => {
        if (item === undefined || item === null || item === "") return;
        sp.append(k, String(item));
      });
      return;
    }

    sp.set(k, String(v));
  });

  const s = sp.toString();
  return s ? `?${s}` : "";
}

