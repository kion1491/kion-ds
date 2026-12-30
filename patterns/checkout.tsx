'use client';
// 주문 · 결제 — 소개 · 결제
// 언제: 담은 것을 확인하고 받는 곳과 결제 방법을 정해 돈을 낸다
// 짜임: Page → 넓은 칸에 Form(받는 곳 · 배송 · 결제), 좁은 칸에 주문 요약 Card
// 바꿀 것: ITEMS, 배송비 규칙, 결제를 부르는 일(pay)
// 틀: AppShell 안에
import { useRef, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import {
  Button, Card, CardGrid, DescriptionItem, DescriptionList, Form, FormRow, LeadingTile, List, ListItem, NumberField, Page, Radio, RadioGroup, Section,
  TextField, toast,
} from 'kion-ds';

const ITEMS = [{ id: 'i1', name: '캔버스 가방', option: '남색', price: 32_000, count: 1 }, { id: 'i2', name: '수첩', option: '줄 있음', price: 8_000, count: 2 }];
const won = (n: number) => `${n.toLocaleString('ko-KR')}원`;

/** 주문 · 결제 — 수량과 배송을 바꾸면 버튼의 금액까지 함께 바뀐다 */
export function Checkout() {
  const [items, setItems] = useState(ITEMS);
  const [ship, setShip] = useState('normal');
  const [value, setValue] = useState({ name: '', phone: '', address: '' });
  const [tried, setTried] = useState(false);
  const [paying, setPaying] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const sum = items.reduce((n, i) => n + i.price * i.count, 0);
  const fee = ship === 'fast' ? 5_000 : sum >= 50_000 ? 0 : 3_000;
  const set = (key: keyof typeof value) => (e: { target: { value: string } }) => setValue((v) => ({ ...v, [key]: e.target.value }));
  const error = (key: keyof typeof value, text: string) => (tried && !value[key].trim() ? text : undefined);
  const pay = () => {
    setTried(true);
    if (Object.values(value).some((v) => !v.trim())) { requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('[aria-invalid=true]')?.focus()); return; }
    setPaying(true); setTimeout(() => { setPaying(false); toast('결제했습니다'); }, 800);
  };

  return (
    <Page title="주문하기">
      <CardGrid columns="2:1">
        <Form ref={form} id="checkout" onSubmit={(e) => { e.preventDefault(); pay(); }}>
          <Section title="받는 곳">
            <div className="flex flex-col gap-space-24">
              <FormRow><TextField label="받는 사람" autoComplete="name" value={value.name} onChange={set('name')} error={error('name', '받는 사람이 비어 있습니다. 이름을 적어 주세요.')} /><TextField label="전화" type="tel" autoComplete="tel" placeholder="010-0000-0000" value={value.phone} onChange={set('phone')} error={error('phone', '전화가 비어 있습니다. 배송 기사가 걸 번호를 적어 주세요.')} /></FormRow>
              <TextField label="주소" autoComplete="street-address" value={value.address} onChange={set('address')} error={error('address', '주소가 비어 있습니다. 동 · 호수까지 적어 주세요.')} />
              <TextField label="배송 기사에게" optional placeholder="문 앞에 두세요" />
            </div>
          </Section>
          <Section title="배송"><RadioGroup label="배송 방법" hideLabel value={ship} onValueChange={setShip}><Radio value="normal">보통 배송 — 1월 2일까지, 5만 원부터 무료</Radio><Radio value="fast">빠른 배송 — 내일까지, 5,000원</Radio></RadioGroup></Section>
          <Section title="결제 방법"><RadioGroup label="결제 방법" hideLabel defaultValue="card"><Radio value="card">카드</Radio><Radio value="bank">계좌 이체</Radio><Radio value="phone">휴대폰</Radio></RadioGroup></Section>
        </Form>
        <Card title="주문 요약" level={2} count={items.length} className="self-start lg:sticky lg:top-0">
          <div className="flex flex-col gap-space-16">
            <List label="담은 것" padding="none" divided>
              {items.map((i) => <ListItem key={i.id} leading={<LeadingTile><ShoppingBag /></LeadingTile>} title={i.name} supporting={`${i.option} · ${won(i.price)}`} trailing={<NumberField label={`${i.name} 수량`} hideLabel className="w-space-120" min={1} max={9} value={i.count} onValueChange={(count) => setItems((all) => all.map((x) => (x.id === i.id ? { ...x, count: count ?? 1 } : x)))} />} />)}
            </List>
            <DescriptionList align="between"><DescriptionItem label="상품 금액">{won(sum)}</DescriptionItem><DescriptionItem label="배송비">{fee ? won(fee) : '무료'}</DescriptionItem><DescriptionItem label="낼 돈" strong>{won(sum + fee)}</DescriptionItem></DescriptionList>
            <Button type="submit" form="checkout" size="l" className="w-full" disabled={paying}>{paying ? '결제하는 중' : `${won(sum + fee)} 결제하기`}</Button>
          </div>
        </Card>
      </CardGrid>
    </Page>
  );
}
