'use client';

import { useEffect, useState } from 'react';

interface Contract {
  id: number;
  user_id: string;
  filename: string;
  original_text?: string;
  analysis?: Record<string, unknown> | null;
  created_at: string;
}

export default function ContractsWidget() {
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchContracts = async () => {
      try {
        const response = await fetch('http://localhost:8000/contracts');
        if (!response.ok) {
          throw new Error(`Backend responded with ${response.status}`);
        }
        const data = await response.json();
        setContracts(data);
      } catch (err) {
        setError('Unable to load contracts from backend.');
        console.error(err);
      }
    };

    fetchContracts();
  }, []);

  return (
    <section className="glass rounded-3xl border border-slate-200/70 p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Connected backend data</h2>
          <p className="mt-1 text-sm text-slate-600">Live contract records loaded from the API.</p>
        </div>
        <span className="rounded-full bg-sahmati-100 px-3 py-1 text-xs font-semibold text-sahmati-800">
          {contracts.length} record{contracts.length === 1 ? '' : 's'}
        </span>
      </div>

      {error ? (
        <div className="mt-4 rounded-2xl bg-rose-50 p-4 text-sm text-rose-700">{error}</div>
      ) : (
        <div className="mt-4 space-y-3">
          {contracts.length === 0 ? (
            <p className="text-sm text-slate-600">No contracts found yet. Create one with the API.</p>
          ) : (
            contracts.slice(0, 3).map((contract) => (
              <div key={contract.id} className="rounded-2xl bg-white p-4 shadow-sm">
                <p className="text-sm font-semibold">{contract.filename}</p>
                <p className="mt-1 text-xs text-slate-500">User: {contract.user_id}</p>
              </div>
            ))
          )}
        </div>
      )}
    </section>
  );
}
