/** Optional writing actions for a single block occurrence. */
export type WritingGutterProps = {
  hasNotes?: boolean;
  onInsert?: () => void;
  onOpenNotes?: () => void;
  onAskAi?: () => void;
};
