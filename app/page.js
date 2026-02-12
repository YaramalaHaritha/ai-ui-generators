"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Card from "@/components/Card";

export default function Home() {
  const [input, setInput] = useState("");
  const [plan, setPlan] = useState(null);
  const [code, setCode] = useState("");
  const [explanation, setExplanation] = useState("");
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateUI = async () => {
    if (!input.trim()) {
      setError("Please enter a description.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: input,
          previousPlan: plan,
        }),
      });

      const data = await res.json();

      if (data.error) {
        setError(data.error);
        setLoading(false);
        return;
      }

      setPlan(data.plan);
      setCode(data.code);
      setExplanation(data.explanation);

      setHistory((prev) => [
        ...prev,
        { plan: data.plan, code: data.code, explanation: data.explanation },
      ]);
    } catch (err) {
      setError("Something went wrong. Try again.");
    }

    setLoading(false);
  };

  const restoreVersion = (index) => {
    const version = history[index];
    setPlan(version.plan);
    setCode(version.code);
    setExplanation(version.explanation);
  };

  const sectionStyle = {
    background: "#ffffff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
    marginBottom: "20px",
  };

  return (
    <div
      style={{
        background: "#f5f7fb",
        minHeight: "100vh",
        padding: "40px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>
        🚀 AI UI Generator
      </h1>

      {/* INPUT SECTION */}
      <div style={sectionStyle}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Describe the UI..."
          style={{
            width: "70%",
            padding: "12px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />
        <button
          onClick={generateUI}
          disabled={loading}
          style={{
            padding: "12px 20px",
            marginLeft: "10px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "none",
            background: loading ? "#999" : "#4f46e5",
            color: "white",
            cursor: "pointer",
          }}
        >
          {loading ? "Generating..." : "Generate UI"}
        </button>

        {error && (
          <p style={{ color: "red", marginTop: "10px" }}>{error}</p>
        )}
      </div>

      {/* TWO COLUMN LAYOUT */}
      <div style={{ display: "flex", gap: "20px" }}>
        {/* LEFT PANEL */}
        <div style={{ flex: 1 }}>
          <div style={sectionStyle}>
            <h2>📋 Planner Output</h2>
            <pre
              style={{
                background: "#f1f1f1",
                padding: "15px",
                borderRadius: "8px",
                overflowX: "auto",
                fontSize: "14px",
              }}
            >
              {plan ? JSON.stringify(plan, null, 2) : "No plan yet"}
            </pre>
          </div>

          <div style={sectionStyle}>
            <h2>🧠 Explanation</h2>
            <p>{explanation || "No explanation yet"}</p>
          </div>

          {history.length > 0 && (
            <div style={sectionStyle}>
              <h3>🕘 Version History</h3>
              {history.map((_, index) => (
                <button
                  key={index}
                  onClick={() => restoreVersion(index)}
                  style={{
                    marginRight: "10px",
                    marginTop: "5px",
                    padding: "8px 12px",
                    borderRadius: "6px",
                    border: "1px solid #ccc",
                    cursor: "pointer",
                  }}
                >
                  Version {index + 1}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT PANEL */}
        <div style={{ flex: 1 }}>
          <div style={sectionStyle}>
            <h2>💻 Generated Code</h2>
            <pre
              style={{
                background: "#1e1e1e",
                color: "#fff",
                padding: "15px",
                borderRadius: "8px",
                overflowX: "auto",
                fontSize: "14px",
              }}
            >
              {code || "No code yet"}
            </pre>
          </div>
        </div>
      </div>

      {/* LIVE PREVIEW */}
      <div style={sectionStyle}>
        <h2>👀 Live Preview</h2>
        <div
          style={{
            padding: "20px",
            border: "1px solid #ddd",
            borderRadius: "10px",
            background: "#fafafa",
          }}
        >
          {plan &&
            plan.components?.map((component, index) => {
              if (component.type === "Navbar") {
                return (
                  <Navbar
                    key={index}
                    title={component.props?.title}
                    items={component.props?.items}
                  />
                );
              }

              if (component.type === "Card") {
                return (
                  <Card key={index} title={component.props?.title}>
                    Sample content
                  </Card>
                );
              }

              return null;
            })}
        </div>
      </div>
    </div>
  );
}
