import { useDeferredValue, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Search as SearchIcon } from 'lucide-react';
import { Button, Chip, ChipGroup, Dialog, EmptyState, IconButton, InfoTag, SearchField } from 'kion-ds';
import { find, KINDS, type Hit } from './search-index';

const STEP = 30;

function useSearch(onGo: () => void) {
  const id = useId();
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState('all');
  const [shown, setShown] = useState(STEP);
  const [cursor, setCursor] = useState(0);
  const late = useDeferredValue(query);
  const all = useMemo(() => find(late), [late]);
  const hits = useMemo(() => (kind === 'all' ? all : all.filter((h) => h.kind === kind)), [all, kind]);
  const list = hits.slice(0, shown);
  const reset = () => { setShown(STEP); setCursor(0); };
  const change = (value: string) => { setQuery(value); setKind('all'); reset(); };
  const go = (hit: Hit) => {
    // 같은 자리를 다시 고르면 주소가 그대로라 스스로 알린다
    if (location.hash === hit.href) dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = hit.href;
    change(''); onGo();
  };
  const move = (to: number) => {
    if (to >= shown && hits.length > shown) setShown(shown + STEP);
    const next = Math.max(0, Math.min(to, hits.length - 1));
    setCursor(next);
    requestAnimationFrame(() => document.getElementById(`${id}-${next}`)?.scrollIntoView({ block: 'nearest' }));
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (!query.trim() || !hits.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); move(cursor + 1); }
    if (e.key === 'ArrowUp') { e.preventDefault(); move(cursor - 1); }
    // 한글을 만드는 중의 Enter는 글자를 끝내는 것이라 넘긴다
    if (e.key === 'Enter' && !e.nativeEvent.isComposing && late === query && list[cursor]) { e.preventDefault(); go(list[cursor]); }
  };
  const open = query.trim() !== '';
  const field = {
    label: '문서 검색', placeholder: '이름 · 쓰임 · 색 코드로 찾기', value: query, autoComplete: 'off', role: 'combobox', 'aria-autocomplete': 'list', 'aria-haspopup': 'listbox',
    'aria-controls': open && list.length ? id : undefined, 'aria-activedescendant': open && list.length ? `${id}-${cursor}` : undefined, onChange: (e: { target: { value: string } }) => change(e.target.value), onKeyDown,
  } as const;
  return { id, open, all, hits, list, kind, setKind: (k: string) => { setKind(k); reset(); }, cursor, setCursor, more: () => setShown(shown + STEP), go, change, field };
}

function Results({ s }: { s: ReturnType<typeof useSearch> }) {
  return (
    <>
      <p role="status" className="flex-none text-body-bold">검색 결과 <span className="text-body-regular text-neutral-3">{s.hits.length}</span></p>
      {s.all.length > 0 && (
        <ChipGroup label="종류" value={s.kind} onValueChange={s.setKind}>
          {[<Chip key="all" value="all" count={s.all.length}>전체</Chip>, ...KINDS.flatMap(([k, name]) => { const n = s.all.filter((h) => h.kind === k).length; return n ? [<Chip key={k} value={k} count={n}>{name}</Chip>] : []; })]}
        </ChipGroup>
      )}
      {s.list.length ? (
        <div className="scroll-area flex min-h-0 flex-1 flex-col">
          <div role="listbox" id={s.id} aria-label="검색 결과" className="flex flex-col">
            {/* 마우스가 멈춰 있는데 목록이 밀려 지나가는 것은 고른 것이 아니다 */}
            {s.list.map((h, i) => (
              <a
                key={h.id} id={`${s.id}-${i}`} role="option" aria-selected={i === s.cursor} tabIndex={-1} href={h.href} data-kind={h.kind}
                onMouseMove={(e) => { if (i !== s.cursor && (e.movementX || e.movementY)) s.setCursor(i); }}
                onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); s.go(h); }}
                className="flex min-h-size-list-m flex-none items-center gap-space-12 rounded-4 px-space-12 py-space-8 text-neutral-1 no-underline aria-selected:bg-brand-selected"
              >
                {(h.color || h.Icon) && <span className="flex size-space-20 flex-none items-center justify-center" aria-hidden="true">{h.Icon ? <h.Icon className="size-space-20" /> : <span className="size-space-20 rounded-4 border border-neutral-1" style={{ background: `var(--${h.name.startsWith('bg-') ? 'background' : h.name.split('-')[0]}-color-${h.name.slice(h.name.indexOf('-') + 1)})` }} />}</span>}
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate">{h.name}{h.ko && <span className="text-neutral-2"> {h.ko}</span>}</span>
                  {h.desc && h.kind !== 'component' && <span className="truncate text-caption-regular text-neutral-2">{h.desc}</span>}
                </span>
                <InfoTag size="xs" className="flex-none">{h.tag}</InfoTag>
              </a>
            ))}
          </div>
          {s.hits.length > s.list.length && <Button variant="ghost" className="mx-auto mt-space-8 flex-none" onClick={s.more}>{`더 보기 · ${s.hits.length - s.list.length}건 남음`}</Button>}
        </div>
      ) : <EmptyState size="s">찾는 것이 없습니다. 다른 이름이나 색 코드(#1b4b90)로 찾아 보세요.</EmptyState>}
    </>
  );
}

/** 넓은 화면 — 헤더의 검색창 아래에 결과가 뜬다. Ctrl+K · ⌘K · / 로 연다 */
function Inline() {
  const input = useRef<HTMLInputElement>(null);
  const [focus, setFocus] = useState(false);
  const s = useSearch(() => { input.current?.blur(); setFocus(false); });
  useEffect(() => {
    const key = (e: globalThis.KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest?.('input, textarea, [contenteditable]');
      if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !typing)) { if (!input.current?.offsetParent) return; e.preventDefault(); input.current.focus(); input.current.select(); }
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, []);
  const shown = focus && s.open;
  return (
    <div className="relative w-popover-s min-w-0 max-w-full max-md:hidden" onFocus={() => setFocus(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false); }}>
      <SearchField {...s.field} ref={input} aria-expanded={shown} aria-keyshortcuts="Control+K Meta+K /" />
      {shown && (
        <div data-search="" className="surface-raised absolute end-0 top-full z-layer mt-space-4 flex w-popover-l max-size-window flex-col gap-space-12 rounded-8 border border-neutral-1 p-space-16 shadow-2" onMouseDown={(e) => { if ((e.target as HTMLElement).closest('a, button')) e.preventDefault(); }}>
          <div className="flex max-h-(--container-dialog-s) flex-col gap-space-12"><Results s={s} /></div>
        </div>
      )}
    </div>
  );
}

/** 휴대폰 — 돋보기를 누르면 화면을 채운 창에서 찾는다 */
function Full({ onGo }: { onGo: () => void }) {
  const input = useRef<HTMLInputElement>(null);
  const s = useSearch(onGo);
  useEffect(() => { const t = setTimeout(() => input.current?.focus(), 50); return () => clearTimeout(t); }, []);
  return <div data-search="" className="flex min-h-0 flex-1 flex-col gap-space-12"><SearchField {...s.field} ref={input} aria-expanded={s.open} />{s.open && <Results s={s} />}</div>;
}

export function Search() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Inline />
      <span className="flex flex-none md:hidden"><Dialog title="문서 검색" size="m" open={open} onOpenChange={setOpen} trigger={<IconButton label="문서 검색 열기" variant="ghost"><SearchIcon /></IconButton>}><Full onGo={() => setOpen(false)} /></Dialog></span>
    </>
  );
}
