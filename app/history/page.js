
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "../../src/app/context/AuthContext";
import ProtectedRoute from "../../src/app/components/ProtectedRoute";

import {
  listenToHistory,
  updateHistory,
  deleteHistory
} from "../../src/app/lib/historyService";

export default function HistoryPage() {
  const { user } = useAuth();

  const [records, setRecords] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editedText, setEditedText] = useState("");

  useEffect(() => {
    if (!user) return;

    const unsubscribe = listenToHistory(user.uid, setRecords);

    return () => unsubscribe();
  }, [user]);

  async function handleUpdate(id) {
    if (!editedText.trim()) {
      alert("Please enter some text.");
      return;
    }

    try {
      await updateHistory(user.uid, id, {
        content: editedText
      });

      setEditingId(null);
      setEditedText("");
    } catch (error) {
      alert("Could not update the record.");
    }
  }

  async function handleDelete(id) {
    if (!confirm("Are you sure you want to delete this record?")) {
      return;
    }

    try {
      await deleteHistory(user.uid, id);
    } catch (error) {
      alert("Could not delete the record.");
    }
  }

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-slate-950 px-6 py-12 text-white">
        <div className="mx-auto max-w-3xl">

          <h1 className="text-3xl font-bold text-cyan-400">
            CyberNova History
          </h1>

          <p className="mt-2 text-slate-400">
            Your saved message and URL checking records.
          </p>

          <Link
            href="/checker-options"
            className="inline-block mt-5 text-cyan-400 hover:underline"
          >
            ← Back to Checkers
          </Link>

          <div className="mt-8 space-y-5">
            {records.length === 0 ? (
              <p className="rounded-xl bg-slate-900 p-6 text-slate-400">
                No checking history found yet.
              </p>
            ) : (
              records.map((record) => (
                <div
                  key={record.id}
                  className="rounded-xl border border-slate-700 bg-slate-900 p-6"
                >
                  <div className="flex justify-between gap-3">
                    <h2 className="text-xl font-bold text-cyan-400">
                      {record.type || "Checking Record"}
                    </h2>

                    <span className="text-sm text-slate-400">
                      {record.createdAt
                        ? new Date(record.createdAt).toLocaleString()
                        : ""}
                    </span>
                  </div>

                  {editingId === record.id ? (
                    <textarea
                      value={editedText}
                      onChange={(e) => setEditedText(e.target.value)}
                      className="mt-4 w-full rounded-lg bg-slate-800 p-3 text-white"
                    />
                  ) : (
                    <p className="mt-4 break-words text-slate-300">
                      {record.content}
                    </p>
                  )}

                  <p className="mt-3 text-sm text-slate-400">
                    Result: {record.result || "Not specified"}
                  </p>

                  <div className="mt-5 flex gap-3">
                    {editingId === record.id ? (
                      <>
                        <button
                          onClick={() => handleUpdate(record.id)}
                          className="rounded-lg bg-cyan-500 px-4 py-2 font-semibold text-slate-950"
                        >
                          Save
                        </button>

                        <button
                          onClick={() => setEditingId(null)}
                          className="rounded-lg border border-slate-600 px-4 py-2"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => {
                          setEditingId(record.id);
                          setEditedText(record.content || "");
                        }}
                        className="rounded-lg bg-blue-600 px-4 py-2"
                      >
                        Edit
                      </button>
                    )}

                    <button
                      onClick={() => handleDelete(record.id)}
                      className="rounded-lg bg-red-600 px-4 py-2"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}
