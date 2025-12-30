'use client';

import { useState } from 'react';
import { Button, Input } from '@qr-generator/ui';
import { Users } from 'lucide-react';
import { useDesignerStore } from '@/store/designer-store';

export const CollaboratorPanel = () => {
  const { collaborators, loadPreset } = useDesignerStore();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'editor' | 'viewer'>('editor');

  const handleAdd = () => {
    if (!email) return;
    loadPreset({
      collaborators: [...collaborators, { email, role, userId: crypto.randomUUID?.() ?? email }]
    });
    setEmail('');
  };

  return (
    <section className="space-y-4">
      <header className="flex items-center gap-2">
        <Users className="h-4 w-4 text-neutral-500" />
        <p className="text-sm font-semibold text-neutral-700">Cộng tác viên</p>
      </header>
      <div className="flex gap-2">
        <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@team.com" />
        <select
          value={role}
          onChange={(e) => setRole(e.target.value as 'editor' | 'viewer')}
          className="rounded-lg border border-neutral-200 px-3 text-sm"
        >
          <option value="editor">Editor</option>
          <option value="viewer">Viewer</option>
        </select>
        <Button type="button" onClick={handleAdd}>
          Mời
        </Button>
      </div>
      <ul className="space-y-2 text-sm">
        {collaborators.length === 0 && <li className="text-neutral-500">Chưa có ai được mời.</li>}
        {collaborators.map((collaborator) => (
          <li key={`${collaborator.email}-${collaborator.role}`} className="flex items-center justify-between">
            <span>{collaborator.email}</span>
            <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-xs capitalize text-neutral-600">
              {collaborator.role}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};
