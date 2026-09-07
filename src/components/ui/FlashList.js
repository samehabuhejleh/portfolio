import { memo } from 'react';

const FlashCell = memo(
  function FlashCell({ item, index, renderItem, estimatedItemSize, extraData }) {
    return (
      <div
        role="listitem"
        className="min-w-0 w-full"
        style={{
          contentVisibility: 'auto',
          containIntrinsicSize: `auto ${estimatedItemSize}px`,
        }}
      >
        {renderItem({ item, index, extraData })}
      </div>
    );
  },
  (prev, next) =>
    prev.item === next.item &&
    prev.index === next.index &&
    prev.renderItem === next.renderItem &&
    prev.estimatedItemSize === next.estimatedItemSize &&
    prev.extraData === next.extraData
);

export default function FlashList({
  data,
  renderItem,
  keyExtractor = (_, index) => String(index),
  estimatedItemSize = 400,
  extraData,
  className = '',
}) {
  return (
    <div className={className} role="list">
      {(data ?? []).map((item, index) => (
        <FlashCell
          key={keyExtractor(item, index)}
          item={item}
          index={index}
          renderItem={renderItem}
          estimatedItemSize={estimatedItemSize}
          extraData={extraData}
        />
      ))}
    </div>
  );
}
