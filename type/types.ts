export interface TreeNode {
  id: string;
  label: string;
  children: TreeNode[];
}

export interface TreeNodeProps {
  node: TreeNode;
  onUpdate: (updatedNode: TreeNode) => void;
  onDelete: (nodeId: string) => void;
  level?: number;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  children: React.ReactNode;
  confirmText?: string;
  showCancel?: boolean;
}

export interface DropdownMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onAddChild: () => void;
  onDelete: () => void;
  position: {
    top: number;
    left: number;
  };
}

export interface MenuPosition {
  top: number;
  left: number;
}