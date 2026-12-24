/** Host-provided heading targets for either form of document navigation. */
export type DocumentHeading = {
  id: string;
  title: string;
  level: number;
};

export type DocumentOutlineProps = {
  headings: readonly DocumentHeading[];
  activeId?: string;
  onJump: (id: string) => void;
  rail?: boolean;
};
