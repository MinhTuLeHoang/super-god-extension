import { For, Show, createSignal, onCleanup, onMount } from 'solid-js';
import type { FeatureViewProps } from '@/registry/types';
import { createFeatureStorage } from '@/platform/storage';

interface NoteItem {
  id: string;
  title: string;
  content: string;
  updatedAt: number;
}

const storage = createFeatureStorage('quick-note');

export default function QuickNoteFeature(props: FeatureViewProps) {
  const [notes, setNotes] = createSignal<NoteItem[]>([]);
  const [activeId, setActiveId] = createSignal<string | null>(null);
  const [title, setTitle] = createSignal('');
  const [content, setContent] = createSignal('');

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      if (activeId() !== null) {
        setActiveId(null);
      } else {
        props.onBack();
      }
    }
  };

  onMount(async () => {
    window.addEventListener('keydown', handleKeyDown);
    const saved = await storage.get<NoteItem[]>('notes', []);
    setNotes(saved);
  });

  onCleanup(() => {
    window.removeEventListener('keydown', handleKeyDown);
  });

  const openEditor = (note?: NoteItem) => {
    if (note) {
      setActiveId(note.id);
      setTitle(note.title);
      setContent(note.content);
    } else {
      setActiveId('new');
      setTitle('');
      setContent('');
    }
  };

  const saveNote = async () => {
    const cleanTitle = title().trim() || 'Untitled Note';
    const cleanContent = content();
    const now = Date.now();
    const currentId = activeId();

    let next: NoteItem[];
    if (currentId === 'new') {
      const created: NoteItem = {
        id: crypto.randomUUID(),
        title: cleanTitle,
        content: cleanContent,
        updatedAt: now,
      };
      next = [created, ...notes()];
    } else {
      next = notes().map((n) =>
        n.id === currentId ? { ...n, title: cleanTitle, content: cleanContent, updatedAt: now } : n,
      );
    }

    setNotes(next);
    await storage.set('notes', next);
    setActiveId(null);
    props.onNotify('Note saved locally', 'success');
  };

  const deleteNote = async (id: string) => {
    const next = notes().filter((n) => n.id !== id);
    setNotes(next);
    await storage.set('notes', next);
    props.onNotify('Note deleted', 'info');
  };

  return (
    <div class="flex h-full flex-col p-3">
      <Show
        when={activeId() !== null}
        fallback={
          <>
            <div class="mb-3 flex items-center justify-between">
              <span class="text-xs text-slate-400">{notes().length} note(s) stored locally</span>
              <button
                type="button"
                onClick={() => openEditor()}
                class="cursor-pointer rounded-md border border-[#00f3ff]/40 bg-[#00f3ff]/10 px-2.5 py-1 text-xs font-medium text-[#00f3ff] hover:bg-[#00f3ff]/20"
              >
                + New Note
              </button>
            </div>

            <div class="flex-1 space-y-1.5 overflow-y-auto">
              <Show
                when={notes().length > 0}
                fallback={
                  <div class="rounded-lg border border-dashed border-white/10 p-6 text-center text-xs text-slate-500">
                    No notes yet. Click "+ New Note" to capture an idea.
                  </div>
                }
              >
                <For each={notes()}>
                  {(note) => (
                    <div class="flex items-center justify-between rounded-lg border border-white/10 bg-[#111827] px-3 py-2 hover:border-[#00f3ff]/30">
                      <button
                        type="button"
                        onClick={() => openEditor(note)}
                        class="min-w-0 flex-1 cursor-pointer text-left"
                      >
                        <div class="truncate text-xs font-medium text-slate-100">{note.title}</div>
                        <div class="truncate text-[11px] text-slate-500">
                          {note.content || 'Empty note'}
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteNote(note.id)}
                        class="ml-2 cursor-pointer rounded px-1.5 py-0.5 text-[11px] text-slate-500 hover:bg-rose-500/10 hover:text-rose-400"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </For>
              </Show>
            </div>
          </>
        }
      >
        <div class="flex h-full flex-col gap-2.5">
          <input
            type="text"
            value={title()}
            onInput={(e) => setTitle(e.currentTarget.value)}
            placeholder="Note title..."
            class="rounded-md border border-white/10 bg-[#111827] px-3 py-2 text-xs font-medium text-slate-100 placeholder-slate-500 outline-none focus:border-[#00f3ff]/50"
          />
          <textarea
            value={content()}
            onInput={(e) => setContent(e.currentTarget.value)}
            placeholder="Write your note here..."
            class="min-h-0 flex-1 resize-none rounded-md border border-white/10 bg-[#111827] p-3 text-xs leading-relaxed text-slate-200 placeholder-slate-500 outline-none focus:border-[#00f3ff]/50"
          />
          <div class="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setActiveId(null)}
              class="cursor-pointer rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300 hover:bg-white/10"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={saveNote}
              class="cursor-pointer rounded-md border border-[#00f3ff]/40 bg-[#00f3ff]/15 px-3 py-1.5 text-xs font-medium text-[#00f3ff] hover:bg-[#00f3ff]/25"
            >
              Save Note
            </button>
          </div>
        </div>
      </Show>
    </div>
  );
}
