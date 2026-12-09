import { useState } from 'react'
import {
  ChevronDown,
  ChevronRight,
  FileCode2,
  Folder,
  FolderOpen,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Wrench,
} from 'lucide-react'
import { FILE_SAFETY_META, SAMPLE_FILE_TREE } from '../content/fileTree'
import { FileSafety, FileTreeNode } from '../content/types'

interface FileTreeExplorerProps {
  onOpenTerm: (termId: string) => void
}

function SafetyIcon({ safety }: { safety: FileSafety }) {
  switch (safety) {
    case 'safe':
      return <ShieldCheck size={14} />
    case 'caution':
      return <Wrench size={14} />
    case 'dont-touch':
      return <ShieldAlert size={14} />
    case 'secret':
      return <Lock size={14} />
  }
}

export function FileTreeExplorer({ onOpenTerm }: FileTreeExplorerProps) {
  const [selected, setSelected] = useState<FileTreeNode>(SAMPLE_FILE_TREE[1])
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    'folder-agents': true,
    'folder-src': true,
  })

  const toggleFolder = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const renderNode = (node: FileTreeNode, depth = 0) => {
    const isFolder = node.type === 'folder' && node.children && node.children.length > 0
    const isOpen = !!expanded[node.id]
    const isSelected = selected.id === node.id

    return (
      <div key={node.id}>
        <button
          type="button"
          className={`wf-tree__row ${isSelected ? 'wf-tree__row--selected' : ''}`}
          style={{ paddingLeft: `${10 + depth * 18}px` }}
          onClick={() => {
            setSelected(node)
            if (isFolder) toggleFolder(node.id)
          }}
        >
          <span className="wf-tree__chevron">
            {isFolder ? (
              isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />
            ) : (
              <span className="wf-tree__dot" />
            )}
          </span>
          <span className="wf-tree__icon">
            {node.type === 'folder' ? (
              isOpen ? <FolderOpen size={15} /> : <Folder size={15} />
            ) : (
              <FileCode2 size={15} />
            )}
          </span>
          <span className="wf-tree__name">{node.name}</span>
          <span className={`wf-safety wf-safety--${node.safety}`}>
            {FILE_SAFETY_META[node.safety].label}
          </span>
        </button>

        {isFolder && isOpen && node.children
          ? node.children.map((child) => renderNode(child, depth + 1))
          : null}
      </div>
    )
  }

  return (
    <div className="wf-widget">
      <div className="wf-widget__header">
        <div>
          <span className="wf-tag">Интерактивная карта</span>
          <h4 className="wf-widget__title">Кликабельное дерево файлов проекта</h4>
        </div>
        <span className="wf-muted wf-widget__hint">
          Нажми на любой файл или папку
        </span>
      </div>

      <div className="wf-tree-grid">
        <div className="wf-tree__list" role="tree" aria-label="Дерево файлов проекта">
          {SAMPLE_FILE_TREE.map((node) => renderNode(node, 0))}
        </div>

        <div className="wf-tree__inspector">
          <div className="wf-tree__inspector-top">
            <code className="wf-tree__selected-name">{selected.name}</code>
            <span className={`wf-safety wf-safety--${selected.safety}`}>
              <SafetyIcon safety={selected.safety} />
              <span>{FILE_SAFETY_META[selected.safety].label}</span>
            </span>
          </div>

          <p className="wf-tree__role">{selected.shortRole}</p>
          <p className="wf-tree__desc">{selected.explanation}</p>

          <div className="wf-tree__meta-grid">
            <div className="wf-tree__meta-box">
              <div className="wf-label">Аналогия в Figma</div>
              <p>{selected.figmaAnalogy}</p>
            </div>
            <div className="wf-tree__meta-box">
              <div className="wf-label">Можно ли править?</div>
              <p>{selected.canEdit}</p>
            </div>
          </div>

          {selected.relatedTermId ? (
            <button
              type="button"
              className="wf-btn wf-btn--sm"
              onClick={() => onOpenTerm(selected.relatedTermId!)}
            >
              Открыть карточку термина в словаре →
            </button>
          ) : null}
        </div>
      </div>
    </div>
  )
}
