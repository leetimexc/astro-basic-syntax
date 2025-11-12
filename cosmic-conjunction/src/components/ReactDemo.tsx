import { useState } from "react";
import { useStore } from "@nanostores/react";
import { count, incrementCount } from "../stores/counterStore";

interface ReactDemoProps {
  title?: string;
}

export default function ReactDemo({
  title = "React 组件示例",
}: ReactDemoProps) {
  // 使用全局状态
  const globalCount = useStore(count);
  const [text, setText] = useState("");

  return (
    <div
      style={{
        padding: "2rem",
        maxWidth: "600px",
        margin: "0 auto",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <h1 style={{ color: "#3b82f6" }}>{title}</h1>

      {/* 计数器示例 */}
      <div
        style={{
          padding: "1.5rem",
          background: "#f3f4f6",
          borderRadius: "8px",
          marginBottom: "1.5rem",
        }}
      >
        <h2>计数器（全局状态）</h2>
        <p style={{ fontSize: "2rem", fontWeight: "bold", color: "#1f2937" }}>
          当前计数: {globalCount}
        </p>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button
            onClick={incrementCount}
            style={{
              padding: "0.5rem 1rem",
              background: "#3b82f6",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "1rem",
            }}
          >
            增加
          </button>
          <button
            onClick={() => count.set(count.get() - 1)}
            style={{
              padding: "0.5rem 1rem",
              background: "#ef4444",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "1rem",
            }}
          >
            减少
          </button>
          <button
            onClick={() => count.set(0)}
            style={{
              padding: "0.5rem 1rem",
              background: "#6b7280",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "1rem",
            }}
          >
            重置
          </button>
        </div>
        <p
          style={{
            marginTop: "1rem",
            fontSize: "0.875rem",
            color: "#6b7280",
            fontStyle: "italic",
          }}
        >
          💡 这个计数器与 Astro 和 Vue 组件共享状态
        </p>
      </div>

      {/* 输入框示例 */}
      <div
        style={{
          padding: "1.5rem",
          background: "#f3f4f6",
          borderRadius: "8px",
        }}
      >
        <h2>输入框</h2>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="输入一些文字..."
          style={{
            width: "100%",
            padding: "0.75rem",
            fontSize: "1rem",
            border: "2px solid #d1d5db",
            borderRadius: "6px",
            marginBottom: "1rem",
            boxSizing: "border-box",
          }}
        />
        {text && (
          <p
            style={{
              padding: "1rem",
              background: "#dbeafe",
              borderRadius: "6px",
              color: "#1e40af",
            }}
          >
            你输入了: <strong>{text}</strong>
          </p>
        )}
      </div>
    </div>
  );
}
