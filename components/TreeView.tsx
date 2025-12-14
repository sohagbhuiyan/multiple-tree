'use client';

import React, { useState } from 'react';
import { TreeNode } from './TreeNode';
import { initialTreeData } from './treeData';
import { TreeNode as TreeNodeType } from '../type/types';

export const TreeView: React.FC = () => {
  const [treeData, setTreeData] = useState<TreeNodeType[]>(initialTreeData);

  const handleNodeUpdate = (nodeId: string, updatedNode: TreeNodeType) => {
    const updateNodeRecursive = (nodes: TreeNodeType[]): TreeNodeType[] => {
      return nodes.map(node => {
        if (node.id === nodeId) {
          return updatedNode;
        }
        if (node.children && node.children.length > 0) {
          return {
            ...node,
            children: updateNodeRecursive(node.children)
          };
        }
        return node;
      });
    };

    setTreeData(updateNodeRecursive(treeData));
  };

  const handleNodeDelete = (nodeId: string) => {
    const deleteNodeRecursive = (nodes: TreeNodeType[]): TreeNodeType[] => {
      return nodes.filter(node => {
        if (node.id === nodeId) {
          return false;
        }
        if (node.children && node.children.length > 0) {
          node.children = deleteNodeRecursive(node.children);
        }
        return true;
      });
    };

    setTreeData(deleteNodeRecursive(treeData));
  };

  return (
    <div className="min-h-screen bg-slate-200 p-8 py-10">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            Multi-Level Tree Component
          </h1>
          
          <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
            {treeData.map(node => (
              <TreeNode
                key={node.id}
                node={node}
                onUpdate={(updatedNode) => handleNodeUpdate(node.id, updatedNode)}
                onDelete={handleNodeDelete}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TreeView;