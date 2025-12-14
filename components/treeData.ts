import { TreeNode } from "@/type/types";

export const initialTreeData :TreeNode[] = [
  {
    id: '1',
    label: 'Node 1',
    children: [
      {
        id: '1-1',
        label: 'Sub Node 1',
        children: []
      },
      {
        id: '1-2',
        label: 'Sub Node 2',
        children: []
      }
    ]
  },
  {
    id: '2',
    label: 'Node 2',
    children: []
  },
  {
    id: '3',
    label: 'Node 3',
    children: []
  },
  {
    id: '4',
    label: 'Node 4',
    children: []
  },
  {
    id: '5',
    label: 'Node 5',
    children: []
  }
];
