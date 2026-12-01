import { useState } from 'react';
import type { FormEvent } from 'react';

type AddSubtaskFormProps = {
  onAdd: (title: string) => Promise<void>;
};

export function AddSubtaskForm({ onAdd }: AddSubtaskFormProps) {
  const [title, setTitle] = useState('');
  const trimmed = title.trim();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!trimmed) return;
    await onAdd(trimmed);
    setTitle('');
  }

  return (
    <form className="add-subtask" onSubmit={handleSubmit}>
      <input
        aria-label="Nueva subtarea"
        placeholder="Añadir una subtarea…"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <button type="submit" className="button button--dashed" disabled={!trimmed}>
        + Añadir
      </button>
    </form>
  );
}
