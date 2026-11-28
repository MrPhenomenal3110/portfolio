import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from '@ui-sdk/react/segmented-control'

export type FilterOption<T extends string> = { value: T; label: string }

export function WritingFilter<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T
  options: Array<FilterOption<T>>
  onChange: (value: T) => void
}) {
  return (
    <SegmentedControl<T>
      aria-label="Filter by type"
      value={value}
      onValueChange={(v) => v && onChange(v)}
    >
      <SegmentedControlIndicator />
      {options.map((o) => (
        <SegmentedControlItem key={o.value} value={o.value}>
          {o.label}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  )
}
