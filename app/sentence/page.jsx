"use client";
import "../globals.css";
import "../css/sentence.css";
import Edit from "../components/Edit.jsx";

import { useState, useEffect } from "react";

export default function Sentence() {
  const [sentenceBG, setSentenceBG] = useState("");
  const [sentenceEU, setSentenceEU] = useState("");
  const [selectedSentence, setSelectedSentence] = useState({});
  const [all, setAll] = useState([]);
  const [isOpenModal, setIsOpenModal] = useState(false);

  async function handleGET() {
    const response = await fetch("/api/sentence/all", {
      method: "GET",
    });

    if (!response.ok) {
      console.error("Nema");
      return;
    }

    const all = await response.json();
    console.log("Fetched sentences:", all);
    setAll(all);
  }

  async function handlePOST() {
    const response = await fetch("/api/sentence/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sentenceBG,
        sentenceEU,
      }),
    });

    if (response.ok) {
      const newSentence = await response.json();
      console.log("New sentence added:", newSentence);
    } else {
      console.error("Failed to add sentence");
    }

    setSentenceBG("");
    setSentenceEU("");
    handleGET();
  }

  async function handlePUT(sentence) {
    setIsOpenModal(true);
    setSelectedSentence(sentence);
    console.log("Selected sentence for edit:", sentence);
  }

  async function handleDELETE(id) {
    const response = await fetch(`/api/sentence/delete/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      console.error("Failed to delete sentence with id:", id);
      return;
    }

    handleGET();
  }

  useEffect(() => {
    handleGET();
  }, []);

  return (
    <div className="sentence-container">
      <div className="sentence-wrapper">
        <div className="sentence-form-card">
          <h1 className="sentence-title">Добави изречения</h1>
          <p className="sentence-subtitle">
            Въведи изречение и го добави в таблицата.
          </p>

          <form onSubmit={() => handlePOST()} className="sentence-form">
            <div className="form-group">
              <label className="form-label">BG - Изречение:</label>
              <input
                className="form-input"
                type="text"
                value={sentenceBG}
                onChange={(e) => setSentenceBG(e.target.value)}
                placeholder="Напр. Hello, how are you?"
                autoComplete="off"
              />
            </div>
            <div className="form-group">
              <label className="form-label">EU - Изречение:</label>
              <input
                className="form-input"
                type="text"
                value={sentenceEU}
                onChange={(e) => setSentenceEU(e.target.value)}
                placeholder="Напр. Hello, how are you?"
                autoComplete="off"
              />
            </div>
            <button className="form-button" type="button" onClick={handlePOST}>
              Добави
            </button>
          </form>
        </div>

        {/* Table Section */}
        <div className="sentence-table-card">
          <div className="sentence-table-header">
            <h2 className="sentence-table-title">Списък изречения</h2>
            {all.length === 1 ? (
              <p className="text-gray-600 text-sm mt-1">{all.length} запис</p>
            ) : (
              <p className="text-gray-600 text-sm mt-1">{all.length} записа</p>
            )}
          </div>

          <div className="sentence-table-wrapper">
            <table className="sentence-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>EU</th>
                  <th>BG</th>
                  <th>Действия</th>
                </tr>
              </thead>
              <tbody>
                {all.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center py-4">
                      Няма изречения.
                    </td>
                  </tr>
                ) : (
                  all.map((sentence) => (
                    <tr key={sentence.id}>
                      <td>{sentence.id}</td>
                      <td>{sentence.sentenceEU}</td>
                      <td>{sentence.sentenceBG}</td>
                      <td>
                        <button
                          onClick={() => {
                            handlePUT(sentence);
                          }}
                          className="btn-edit">Редактирай</button>
                        <button 
                          onClick={() => handleDELETE(sentence.id)}
                          className="btn-delete">Изтрий</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <Edit
            selectedSentence={selectedSentence}
            isVisible={isOpenModal}
            onClose={() => setIsOpenModal(false)}
            onSaved={(updated) => {
              setAll((prev) =>
                prev.map((s) => (s.id === updated.id ? updated : s))
              );
            }}
          />
        </div>
      </div>
    </div>
  );
}
