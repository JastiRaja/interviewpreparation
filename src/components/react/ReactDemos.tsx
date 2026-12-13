import type { ReactNode } from "react";
import InteractiveCounter from "../InteractiveCounter";
import TodoList from "../TodoList";
import ReactPracticalDemo from "../ReactPracticalDemo";

export function renderReactDemo(demoId: string): ReactNode {
  switch (demoId) {
    case "counter":
      return <InteractiveCounter />;
    case "todo":
      return <TodoList />;
    default:
      if (demoId.startsWith("practical-")) {
        return <ReactPracticalDemo conceptId={demoId.replace("practical-", "")} />;
      }
      return null;
  }
}