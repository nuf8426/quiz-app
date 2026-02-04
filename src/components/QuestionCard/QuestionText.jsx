import React from "react";

export default function QuestionText({ text }) {
  return <h2 className="text-lg font-semibold mb-4" dangerouslySetInnerHTML={{ __html: text }} />;
}
