'use client';

import React, { useState } from 'react';
import { ChevronRight, ChevronDown, MoreVertical, FolderClosed, FolderOpen, File } from 'lucide-react';
import { Modal } from './Modal';
import { DropdownMenu } from './Dropdown';
import { TreeNodeProps, TreeNode as TreeNodeType, MenuPosition } from '../type/types';

export const TreeNode: React.FC<TreeNodeProps> = ({ 
  node, 
  onUpdate, 
  onDelete, 
  level = 0 
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [showMenu, setShowMenu] = useState<boolean>(false);
  const [menuPosition, setMenuPosition] = useState<MenuPosition>({ top: 0, left: 0 });
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [newChildLabel, setNewChildLabel] = useState<string>('');

  const hasChildren = node.children && node.children.length > 0;

  const handleMenuClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    setMenuPosition({
      top: rect.bottom + 5,
      left: rect.left - 120
    });
    setShowMenu(!showMenu);
  };

  const handleAddChild = () => {
    setShowAddModal(true);
  };

  const handleConfirmAdd = () => {
    if (newChildLabel.trim()) {
      const newChild: TreeNodeType = {
        id: `${node.id}-${Date.now()}`,
        label: newChildLabel,
        children: []
      };
      
      const updatedNode: TreeNodeType = {
        ...node,
        children: [...(node.children || []), newChild]
      };
      
      onUpdate(updatedNode);
      setNewChildLabel('');
      setShowAddModal(false);
      setIsExpanded(true);
    }
  };

  const handleDelete = () => {
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    onDelete(node.id);
    setShowDeleteModal(false);
  };

  const handleChildUpdate = (updatedChild: TreeNodeType) => {
    const updatedChildren = node.children.map(child =>
      child.id === updatedChild.id ? updatedChild : child
    );
    
    onUpdate({ ...node, children: updatedChildren });
  };

  const handleChildDelete = (childId: string) => {
    const updatedChildren = node.children.filter(child => child.id !== childId);
    onUpdate({ ...node, children: updatedChildren });
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleConfirmAdd();
    }
  };

  return (
    <div className="select-none">
      <div
        className={`flex items-center gap-2 py-2 px-3 hover:bg-gray-100 rounded transition group ${
          isExpanded && hasChildren ? 'bg-blue-100' : ''
        }`}
        style={{ paddingLeft: `${level * 24 + 12}px` }}
      >
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-5 h-5 flex items-center justify-center hover:bg-gray-200 rounded transition"
          aria-label={isExpanded ? 'Collapse' : 'Expand'}
        >
          {hasChildren ? (
            isExpanded ? (
              <ChevronDown size={16} className="text-gray-600 cursor-pointer" />
            ) : (
              <ChevronRight size={16} className="text-gray-600 cursor-pointer" />
            )
          ) : (
            <span className="w-4" />
          )}
        </button>

        {hasChildren ? (
          isExpanded ? (
            <FolderOpen size={18} className="text-blue-500" />
          ) : (
            <FolderClosed size={18} className="text-blue-500" />
          )
        ) : (
          <File size={18} className="text-gray-400" />
        )}

        <span className="flex-1 text-sm font-medium text-gray-800">{node.label}</span>

        <button
          onClick={handleMenuClick}
          className="w-6 h-6 flex items-center justify-center hover:bg-gray-200 rounded opacity-0 group-hover:opacity-100 transition"
          aria-label="Options"
        >
          <MoreVertical size={16} className="text-gray-600" />
        </button>

        <DropdownMenu
          isOpen={showMenu}
          onClose={() => setShowMenu(false)}
          onAddChild={handleAddChild}
          onDelete={handleDelete}
          position={menuPosition}
        />
      </div>

      {isExpanded && hasChildren && (
        <div>
          {node.children.map(child => (
            <TreeNode
              key={child.id}
              node={child}
              onUpdate={handleChildUpdate}
              onDelete={handleChildDelete}
              level={level + 1}
            />
          ))}
        </div>
      )}

      <Modal
        isOpen={showAddModal}
        onClose={() => {
          setShowAddModal(false);
          setNewChildLabel('');
        }}
        onConfirm={handleConfirmAdd}
        title="Add Child Node"
        confirmText="Add"
      >
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Label
          </label>
          <input
            type="text"
            value={newChildLabel}
            onChange={(e) => setNewChildLabel(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter node label"
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
          />
        </div>
      </Modal>

      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleConfirmDelete}
        title="Confirm Delete"
        confirmText="Delete"
      >
        <div className="text-sm text-gray-600">
          <p>Are you sure you want to delete <strong>&quot;{node.label}&quot;</strong>?</p>
          {hasChildren && (
            <p className="mt-2 text-red-600 font-medium">
              This will also delete all {node.children.length} child node(s).
            </p>
          )}
        </div>
      </Modal>
    </div>
  );
};
