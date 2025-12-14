import { DropdownMenuProps } from '@/type/types';
import React from 'react';

export const DropdownMenu:React.FC<DropdownMenuProps> = ({ isOpen, onClose, onAddChild, onDelete, position }) => {
  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-10" onClick={onClose} />
      <div 
        className="absolute bg-white border border-gray-200 rounded-lg shadow-lg py-1 w-40 z-20"
        style={{ top: position.top, left: position.left }}
      >
        <button
          onClick={(e) => {
            e.stopPropagation();
            onAddChild();
            onClose();
          }}
          className="w-full px-4 py-2 text-left hover:bg-gray-100 text-sm"
        >
          Add Child
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
            onClose();
          }}
          className="w-full px-4 py-2 text-left hover:bg-gray-100 text-sm text-red-600"
        >
          Delete
        </button>
      </div>
    </>
  );
};
