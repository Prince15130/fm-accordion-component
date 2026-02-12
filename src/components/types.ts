export interface AccordionItemData {
  id: string;
  title: string;
  content: React.ReactNode;
}

export interface AccordionProps {
  items: AccordionItemData[];
  allowsMultiple?: boolean;
  defaultOpenItems?: string[];
  className?: string;
}

export interface AccordionItemProps {
  id: string;
  title: string;
  content: React.ReactNode;
  isOpen: boolean;
  onToggle: (id: string) => void;
}
