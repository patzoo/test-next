"use client";

import React, { useMemo, useState, useEffect } from "react";
import "../css/word.css";

export default function Word() {
  const [euTitle, setEuTitle] = useState("");
  const [bgTitle, setBgTitle] = useState("");
  const [editId, setEditId] = useState(0);
  const [allWords, setAllWords] = useState([]);

  async function all() {
    try {
      const res = await fetch("/api/word/all", {
        method: "GET",
      });

      if (!res.ok) {
        alert("не успешно");
        return;
      }

      const all = await res.json();
      setAllWords(Array.isArray(all) ? all : []);
    } catch (e) {
      console.error(e);
      alert("не успешно");
    }
  }
  useEffect(() => {
    all();
  }, []);

  const canAdd = useMemo(() => {
    return euTitle.trim().length > 0 && bgTitle.trim().length > 0;
  }, [euTitle, bgTitle]);

  async function handleSubmit(e) {
    e.preventDefault();
    const res = await fetch("/api/word/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ wordEng: euTitle, wordBg: bgTitle }),
    });

    console.log("response is :", res);

    if (!res.ok) {
      alert("не успешно");
      return;
    }

    const created = await res.json();
    setAllWords((prev) => [created, ...prev]);

    setEuTitle("");
    setBgTitle("");
  }

  async function handleSaveEditData(id, bgWord, euWord) {
    setBgTitle(bgWord);
    setEuTitle(euWord);
    setEditId(id);
  }

  async function handleChangeButton() {
    if (euTitle.trim().length <= 0 || bgTitle.trim().length <= 0) {
      alert("моля въведете правилни данни");
      return;
    }
    if (editId == 0) {
      alert("не е възможна операцията ");
      return;
    }
    const res = await fetch(`/api/word/${editId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ wordEng: euTitle, wordBg: bgTitle }),
    });

    if (res.ok) {
      setEditId(0);
      setEuTitle("");
      setBgTitle("");
    }
  }

  async function handleDelete(id) {
    try {
    const res = await fetch(`/api/word/delete?id=${id}`, { 
      method: "DELETE"
    });

    console.log("response is :", res);

    if (!res.ok) {
      alert("не успешно");
      return;
    }

    setAllWords((x) => x.filter((word) => word.id !== id));
    } catch (e) {
      console.error(e);
      alert("не успешно изтриване");
  }
}

  return (
    <div className="word-page">
      <form className="word-container">
        <h1 className="word-title">Добави думи</h1>
        <p className="word-subtitle">
          Въведи 2 думи (EU + BG) и ги добави в таблицата.
        </p>

        <div className="word-grid">
          <label className="field">
            <span className="field-label">EU дума</span>
            <input
              className="field-input"
              type="text"
              value={euTitle}
              onChange={(e) => setEuTitle(e.target.value)}
              placeholder="Напр. hello"
              autoComplete="off"
            />
          </label>

          <label className="field">
            <span className="field-label">BG дума</span>
            <input
              className="field-input"
              type="text"
              value={bgTitle}
              onChange={(e) => setBgTitle(e.target.value)}
              placeholder="Напр. здравей"
              autoComplete="off"
            />
          </label>
        </div>

        <div className="word-actions">
          {editId != 0 ? (
            <button
              onClick={handleChangeButton}
              className="btn-primary"
              type="submit"
            >
              Промени
            </button>
          ) : (
            <button
              className="btn-primary"
              type="button"
              onClick={handleSubmit}
              disabled={!canAdd}
            >
              Добави
            </button>
          )}

          <button
            className="btn-ghost"
            type="button"
            onClick={() => {
              setEuTitle("");
              setBgTitle("");
            }}
          >
            Изчисти
          </button>
        </div>
      </form>

      <div className="table-card" aria-live="polite">
        <div className="table-header">
          <h2 className="table-title">Списък думи</h2>
          <span className="table-count">{allWords.length} записа</span>
        </div>

        <div className="table-scroll">
          <table className="word-table">
            <thead>
              <tr>
                <th>#</th>
                <th>EU</th>
                <th>BG</th>
                <th>Добавено</th>
                <th>Фунцкии</th>
              </tr>
            </thead>
            <tbody>
              {allWords.length === 0 ? (
                <tr>
                  <td colSpan={5} className="empty-state">
                    Няма добавени думи. Попълни двете полета и натисни „Добави“.
                  </td>
                </tr>
              ) : (
                allWords.map((row, idx) => (
                  <tr key={row.id}>
                    <td>{idx + 1}</td>
                    <td className="mono">{row.euTitle}</td>
                    <td className="mono">{row.bgTitle}</td>
                    <td className="muted">
                      {row.createdAt
                        ? new Date(row.createdAt).toLocaleString("bg-BG")
                        : ""}
                    </td>
                    <td className="gap-2 flex">
                      <button
                        onClick={() =>
                          handleSaveEditData(row.id, row.bgTitle, row.euTitle)
                        }
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                      >
                        Промени
                      </button>
                      <button
                        onClick={() => handleDelete(row.id)}
                        className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
                        Изтрий
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
