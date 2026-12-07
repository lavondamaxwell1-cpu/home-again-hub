import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { STEPS } from '../data/checklistSteps';
import { getMe, toggleChecklistStep } from '../api';

export default function Checklist({ user }) {
  const [done, setDone] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) return;
    getMe()
      .then((me) => setDone(me.checklistDone))
      .catch(() => setError('Could not load your saved progress.'));
  }, [user]);

  async function handleToggle(stepId) {
    try {
      const updated = await toggleChecklistStep(stepId);
      setDone(updated);
    } catch {
      setError('Could not save that check. Please sign in again.');
    }
  }

  const percent = Math.round((done.length / STEPS.length) * 100);

  return (
    <main className="max-w-3xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-green-900">
        First 30 Days Checklist
      </h2>
      <p className="mt-2 text-gray-700">
        Coming home takes a lot of steps. You don’t have to do them all at once
        — one at a time counts.
      </p>

      {!user ? (
        <p className="mt-4 bg-amber-100 border border-amber-300 rounded-lg px-4 py-3 text-sm text-amber-900">
          You can read every step now. To save your checkmarks,{" "}
          <Link to="/signin" className="underline font-medium">
            create a free account or sign in
          </Link>
          — your progress will be waiting when you come back.
        </p>
      ) : (
        <div className="mt-4">
          <div className="h-3 bg-white border rounded-full overflow-hidden">
            <div
              className="h-full bg-green-700 transition-all"
              style={{ width: `${percent}%` }}
            />
          </div>
          <p className="mt-1 text-sm text-gray-600">
            {done.length} of {STEPS.length} steps done ({percent}%)
          </p>
        </div>
      )}
      {error && <p className="mt-2 text-red-700 text-sm">{error}</p>}

      <ul className="mt-6 flex flex-col gap-3">
        {STEPS.map((step, i) => {
          const checked = done.includes(step.id);
          return (
            <li
              key={step.id}
              className="bg-white rounded-xl shadow p-4 flex gap-3 items-start"
            >
              <input
                type="checkbox"
                checked={checked}
                disabled={!user}
                onChange={() => handleToggle(step.id)}
                className="mt-1 h-5 w-5 accent-green-800"
              />
              <div>
                <p
                  className={`font-medium ${checked ? "line-through text-gray-400" : "text-green-950"}`}
                >
                  {i + 1}. {step.text}
                </p>
                <p className="text-sm text-gray-600">{step.hint}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}