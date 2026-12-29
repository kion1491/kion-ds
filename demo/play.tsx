import { useMemo, useState, type ReactNode } from 'react';
import { Copy, RefreshCw } from 'lucide-react';
import { Button, Dropdown, NumberField, SegmentedControl, TextField, Toggle, toast } from 'kion-ds';
import { jsx } from './jsx';

type Common = { label?: string; when?: (v: never) => boolean };
type Select<T extends string | number> = Common & { kind: 'select'; options: readonly T[]; init: T };
type Flag = Common & { kind: 'flag'; init: boolean };
type Text = Common & { kind: 'text'; init: string };
type Num = Common & { kind: 'number'; init: number; min: number; max: number; step?: number };
export type Control = Select<string> | Select<number> | Flag | Text | Num;

export const select = <const T extends string | number>(options: readonly T[], init: NoInfer<T>, label?: string) => ({ kind: 'select' as const, options, init, label });
export const flag = (init = false, label?: string): Flag => ({ kind: 'flag', init, label });
export const text = (init: string, label?: string): Text => ({ kind: 'text', init, label });
export const num = (init: number, min: number, max: number, label?: string, step?: number): Num => ({ kind: 'number', init, min, max, label, step });

type Values<C> = { [K in keyof C]: C[K] extends { kind: 'select'; options: readonly (infer T)[] } ? T : C[K] extends { kind: 'flag' } ? boolean : C[K] extends { kind: 'text' } ? string : number };
export type Play = {
  controls: Record<string, Control>;
  render: (v: Record<string, unknown>) => ReactNode;
  /** 자리를 가득 채워 보인다 */
  wide?: boolean;
  /** 옵션마다 하나씩 늘어놓지 않는다 — 여는 버튼뿐인 것, 큰 것 */
  single?: boolean;
  /** 화면을 읽어 코드를 만들 수 없을 때 — 따로 띄운 창에 그리는 것 */
  code?: (v: Record<string, unknown>) => string;
};
/** 만져 볼 수 있는 보기 하나. render가 돌려준 요소가 그대로 화면이자 코드다 */
export const play = <const C extends Record<string, { kind: string }>>(controls: C, render: (v: Values<C>) => ReactNode, more: Pick<Play, 'wide' | 'single' | 'code'> = {}): Play => ({ controls: controls as unknown as Play['controls'], render: render as Play['render'], ...more });

export const initial = (p: Play) => Object.fromEntries(Object.entries(p.controls).map(([k, c]) => [k, c.init]));

const copy = (what: string, done: string) => navigator.clipboard.writeText(what).then(() => toast(done), () => toast('복사하지 못했습니다. 직접 골라 복사해 주세요', { error: true }));

function Field({ name, control, value, onChange }: { name: string; control: Control; value: unknown; onChange: (v: unknown) => void }) {
  const label = control.label ?? name;
  if (control.kind === 'flag') return <label className="flex min-h-size-control-s cursor-pointer items-center justify-between gap-space-8 text-body-medium"><span className="min-w-0 wrap-anywhere">{label}</span><Toggle checked={value as boolean} onCheckedChange={onChange} /></label>;
  if (control.kind === 'text') return <TextField label={label} value={value as string} onChange={(e) => onChange(e.target.value)} />;
  if (control.kind === 'number') return <NumberField label={label} value={value as number} min={control.min} max={control.max} step={control.step} onValueChange={(v) => v !== null && onChange(v)} />;
  const options = control.options.map((o) => ({ value: String(o), label: String(o) }));
  const back = (v: string) => onChange(control.options.find((o) => String(o) === v));
  if (options.length <= 5 && options.reduce((n, o) => n + o.label.length + 3, 0) <= 26) return <div className="flex flex-col gap-space-6"><span className="text-body-medium">{label}</span><SegmentedControl label={label} value={String(value)} onValueChange={back} options={options} className="max-w-full" /></div>;
  return <Dropdown label={label} value={String(value)} onValueChange={(v) => v && back(v)} options={options} />;
}

/** 옵션을 바꾸면 보기와 코드가 함께 바뀐다 */
export function Playground({ spec, title, slug }: { spec: Play; title: string; slug: string }) {
  const [values, setValues] = useState<Record<string, unknown>>(() => initial(spec));
  const [phone, setPhone] = useState('full');
  const node = spec.render(values);
  const code = spec.code?.(values) ?? jsx(node) ?? '';
  const keys = Object.keys(spec.controls);
  const changed = keys.some((k) => values[k] !== spec.controls[k].init);
  const ask = `kion-ds의 ${title}을(를) 아래 모양으로 넣어 줘. 먼저 node_modules/kion-ds/docs/components/${slug}.md를 읽고 그 규칙을 따라 줘.\n\n${code}`;
  return (
    <div data-playground="" className="overflow-hidden rounded-12 border border-neutral-1">
      <div className="grid @min-[820px]:grid-cols-[minmax(0,1fr)_280px]">
        <div className="flex min-w-0 flex-col">
          <div className="flex flex-wrap items-center justify-between gap-space-8 border-b border-neutral-2 px-space-16 py-space-8">
            <SegmentedControl label="보기의 폭" value={phone} onValueChange={setPhone} options={[{ value: 'full', label: '가득' }, { value: 'phone', label: '휴대폰 폭' }]} />
            <Button variant="ghost" size="s" disabled={!changed} onClick={() => setValues(initial(spec))}><RefreshCw />처음으로</Button>
          </div>
          <div className="flex stage flex-1 items-center justify-center p-space-24 max-md:p-space-16">
            <div data-preview="" className={`flex min-w-0 max-w-full justify-center ${phone === 'phone' ? 'w-dialog-xs' : 'w-full'} ${spec.wide ? '*:w-full' : ''}`}>{node}</div>
          </div>
        </div>
        <div role="group" aria-label="옵션" className="flex min-w-0 flex-col gap-space-16 border-neutral-2 bg-neutral-2 p-space-16 @max-[819px]:border-t @min-[820px]:border-s">
          <p className="text-caption-bold text-neutral-2">옵션</p>
          {keys.length ? keys.map((k) => <Field key={k} name={k} control={spec.controls[k]} value={values[k]} onChange={(v) => setValues({ ...values, [k]: v })} />) : <p className="text-neutral-3">바꿀 옵션이 없습니다.</p>}
        </div>
      </div>
      <div className="border-t border-neutral-2 bg-neutral-2">
        <div className="flex flex-wrap items-center justify-between gap-space-8 px-space-16 pt-space-8">
          <span className="text-caption-bold text-neutral-2">코드</span>
          <span className="flex flex-wrap gap-space-6">
            <Button variant="secondary" size="xs" onClick={() => copy(ask, 'AI에게 붙여 넣을 글을 복사했습니다')}><Copy />AI 요청 문구 복사</Button>
            <Button variant="secondary" size="xs" onClick={() => copy(code, '코드를 복사했습니다')}><Copy />코드 복사</Button>
          </span>
        </div>
        <pre data-code="" tabIndex={0} className="scroll-area code-tall overflow-auto px-space-16 pt-space-4 pb-space-16 font-mono text-caption-regular whitespace-pre text-neutral-1"><code>{code}</code></pre>
      </div>
    </div>
  );
}

/** 고르는 옵션마다 모두 늘어놓는다 */
export function Gallery({ spec }: { spec: Play }) {
  const base = useMemo(() => initial(spec), [spec]);
  const picks = Object.entries(spec.controls).filter(([, c]) => c.kind === 'select');
  const flags = Object.entries(spec.controls).filter(([, c]) => c.kind === 'flag');
  if (spec.single || !(picks.length + flags.length)) return null;
  const cell = (key: string, name: string, v: Record<string, unknown>) => (
    <div key={key} className={`flex min-w-0 flex-col items-start gap-space-8 ${spec.wide ? 'w-full' : ''}`}>
      <span className="font-mono text-caption-regular text-neutral-3">{name}</span>
      <div className={`min-w-0 max-w-full ${spec.wide ? 'w-full' : ''}`}>{spec.render(v)}</div>
    </div>
  );
  return (
    <div data-gallery="" className="flex flex-col divide-y divide-neutral-2 rounded-12 border border-neutral-1">
      {picks.map(([k, c]) => (
        <div key={k} role="group" aria-label={k} className="flex min-w-0 flex-col gap-space-16 p-space-24 max-md:p-space-16">
          <h3 className="text-body-bold">{c.label ?? k}</h3>
          <div className={spec.wide ? 'grid gap-space-24 @min-[820px]:grid-cols-2' : 'flex flex-wrap items-end gap-x-space-24 gap-y-space-16'}>{(c as Select<string>).options.map((o) => cell(String(o), String(o), { ...base, [k]: o }))}</div>
        </div>
      ))}
      {flags.length > 0 && (
        <div role="group" aria-label="켜고 끄는 옵션" className="flex min-w-0 flex-col gap-space-16 p-space-24 max-md:p-space-16">
          <h3 className="text-body-bold">켜고 끄는 옵션</h3>
          <div className={spec.wide ? 'grid gap-space-24 @min-[820px]:grid-cols-2' : 'flex flex-wrap items-end gap-x-space-24 gap-y-space-16'}>{flags.map(([k, c]) => cell(k, `${c.label ?? k}${c.init ? ' 끔' : ''}`, { ...base, [k]: !c.init }))}</div>
        </div>
      )}
    </div>
  );
}
