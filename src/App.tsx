import { DragDropProvider, useDraggable } from "@dnd-kit/react";

function DraggableBox() {
  const { ref } = useDraggable({
    id: 'box-1'
  })

  return (
    <button ref={ref} className="box">
      Arraste-me
    </button>
  )
}

export default function App() {
  return (
    <DragDropProvider>
      <main className="app">
        <h1>dnd-kit demo</h1>
        <DraggableBox />
      </main>
    </DragDropProvider>
  )
}