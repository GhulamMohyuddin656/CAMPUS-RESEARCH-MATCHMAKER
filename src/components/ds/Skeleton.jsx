export const Bar = ({ w = 'w-full', h = 'h-3', round = 'rounded-full' }) => <div className={`${w} ${h} ${round} bg-ds-disabled`} />;

/** Grey placeholder card shown while loading. */
export function SkeletonCard() {
  return (
    <div aria-hidden="true" className="space-y-3 rounded-r16 border border-ds-line bg-surface p-4">
      <Bar w="w-3/4" /><Bar w="w-1/2" h="h-2.5" />
      <div className="flex gap-2"><Bar w="w-16" h="h-6" /><Bar w="w-24" h="h-6" /></div>
      <div className="flex justify-between"><Bar w="w-1/3" h="h-2.5" /><Bar w="w-14" h="h-6" /></div>
    </div>
  );
}
