import React, { useState } from "react";
import type { AccordionProps } from "./types";
import AccordionItem from "./AccordionItem";
import "./Accordion.css";

const Accordion: React.FC<AccordionProps> = ({
  items,
  allowsMultiple = false,
  defaultOpenItems = [],
  className = "",
}) => {
  const [openItems, setOpenItems] = useState<string[]>(defaultOpenItems);

  const handleToggle = (id: string) => {
    if (allowsMultiple) {
      setOpenItems((prevOpenItems) =>
        prevOpenItems.includes(id)
          ? prevOpenItems.filter((itemId) => itemId !== id)
          : [...prevOpenItems, id],
      );
    } else {
      setOpenItems((prevOpenItems) => (prevOpenItems.includes(id) ? [] : [id]));
    }
  };
  return (
    <div className={`accordion ${className}`} aria-label="FAQ" role="region">
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          id={item.id}
          title={item.title}
          content={item.content}
          isOpen={openItems.includes(item.id)}
          onToggle={() => handleToggle(item.id)}
        />
      ))}
    </div>
  );
};

export default Accordion;
