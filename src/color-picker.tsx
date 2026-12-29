'use client';
import { Radio } from '@base-ui/react/radio';
import { RadioGroup } from '@base-ui/react/radio-group';
import { Check } from 'lucide-react';
import { cn } from './cn.js';
import { COLORS, COLOR_NAMES, FOCUS, ON, SOLID, SOLID_HOVER, type Color } from './styles.js';
import { Tooltip } from './tooltip.js';


export type ColorPickerProps = {
  /** 무엇의 색인지 */
  label: string;
  value?: Color;
  defaultValue?: Color;
  onValueChange?: (color: Color) => void;
  colors?: readonly Color[];
  className?: string;
};

/** 정해진 12색에서 하나를 고른다 */
export function ColorPicker({ label, colors = COLORS, onValueChange, className, ...props }: ColorPickerProps) {
  return (
    <RadioGroup {...props} data-kion="color-picker" aria-label={label} onValueChange={onValueChange && ((next) => onValueChange(next as Color))} className={cn('flex flex-wrap gap-space-16', className)}>
      {colors.map((c) => (
        <Tooltip key={c} content={COLOR_NAMES[c]}>
          <Radio.Root value={c} aria-label={COLOR_NAMES[c]} className={cn('inline-flex size-size-control-xs flex-none cursor-pointer items-center justify-center rounded-4 forced-color-adjust-none', FOCUS, SOLID[c], SOLID_HOVER[c], ON[c])}>
            <Radio.Indicator className="flex [&>svg]:size-space-16 [&>svg]:stroke-2"><Check /></Radio.Indicator>
          </Radio.Root>
        </Tooltip>
      ))}
    </RadioGroup>
  );
}
