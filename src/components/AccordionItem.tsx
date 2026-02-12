import React, { useEffect, useRef } from "react";
import type { AccordionItemProps } from "./types";

const AccordionItem: React.FC<AccordionItemProps> = ({
  id,
  title,
  content,
  isOpen,
  onToggle,
}) => {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (detailsRef.current) {
      detailsRef.current.open = isOpen;
    }
  }, [isOpen]);

  const handleToggle = (event: React.SyntheticEvent<HTMLDetailsElement>) => {
    event.preventDefault();
    onToggle(id);
  };

  return (
    <details
      open={isOpen}
      ref={detailsRef}
      onToggle={handleToggle}
      className="accordion-item"
    >
      <summary className="accordion-summary">
        <span className="accordion-title">{title}</span>
        <span className="accordion-icon" aria-hidden="true">
          {isOpen ? "-" : "+"}
        </span>
      </summary>
      <div className="accordion-content">
        <span className="accordion-inner">{content}</span>
      </div>
    </details>
  );
};

export default AccordionItem;
