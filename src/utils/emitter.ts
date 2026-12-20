import mitt from 'mitt';

type Events = {
  'editor:insertTable': void;
  'editor:addColumnBefore': void;
  'editor:addColumnAfter': void;
  'editor:addRowBefore': void;
  'editor:addRowAfter': void;
  'editor:deleteRow': void;
  'editor:deleteColumn': void;
  'editor:mergeCells': void;
  'editor:splitCells': void;
  'editor:toggleBold': void;
  'editor:toggleItalic': void;
  'editor:toggleH1': void;
  'editor:toggleH2': void;
  'editor:toggleH3': void;
  'editor:toggleH4': void;
  'editor:toggleH5': void;
  'editor:isInTableChanged': boolean;
  [key: `show-info-${string}`]: unknown;
  [key: `show-error-${string}`]: unknown;
};
export const emitter = mitt<Events>();