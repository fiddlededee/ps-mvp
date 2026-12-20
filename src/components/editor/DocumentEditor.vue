<template>
  <div class="document-editor">
    <div v-if="docName" class="editor-container">
      <div v-if="editor" class="editor-wrapper">
        <editor-content
          v-show="appStore.viewMode === 'visual'"
          :editor="editor"
        />
        <MarkdownEditor
          v-show="appStore.viewMode === 'markdown'"
          v-model="markdownText"
        />
      </div>
      <div v-else class="text-center pa-8">
        <v-alert
          v-if="!userName"
          type="info"
          variant="tonal"
          class="mx-auto"
          style="max-width: 500px"
        >
          Для начала работы введите имя
        </v-alert>
        <template v-else>
          <v-progress-circular indeterminate color="primary" />
          <p class="mt-4">Загрузка редактора...</p>
        </template>
      </div>
    </div>

    <div v-else class="text-center pa-8">
      <h1 class="text-h4 mb-4">Добро пожаловать!</h1>
      <p class="text-body-1 mb-6">
        Выберите документ для редактирования или создайте новый
      </p>
      <v-alert type="info">
        Список документов будет добавлен на следующем этапе
      </v-alert>
    </div>
  </div>
</template>

<script setup lang="ts">
import { shallowRef, ref, onMounted, onBeforeUnmount, watch } from "vue";
import { storeToRefs } from "pinia";
import { Editor, EditorContent } from "@tiptap/vue-3";
import StarterKit from "@tiptap/starter-kit";
import Collaboration from "@tiptap/extension-collaboration";
import { Markdown } from "@tiptap/markdown";
import { TableRow, TableCell, TableHeader } from "@tiptap/extension-table";
import { CollaborationCaret } from "@tiptap/extension-collaboration-caret";
import { createHocuspocusProvider } from "@/utils/hocuspocusProvider";
import { emitter } from "@/utils/emitter";
import { HtmlTable } from "@/utils/htmlTable";
import MarkdownEditor from "@/components/editor/MarkdownEditor.vue";
import { useAppStore } from "@/stores/app";
import { useUserStore } from "@/stores/user";

const props = defineProps<{
  docName?: string;
}>();

const appStore = useAppStore();
const userStore = useUserStore();
const { userName } = storeToRefs(userStore);
const editor = shallowRef<Editor | undefined>(undefined);
const markdownText = ref("");
let providerInstance: ReturnType<typeof createHocuspocusProvider> | null = null;

function initEditor() {
  if (!props.docName || !userName.value) return;

  cleanup();

  providerInstance = createHocuspocusProvider({
    docName: props.docName,
    userName: userName.value,
  });

  editor.value = new Editor({
    extensions: [
      StarterKit.configure({
        undoRedo: false,
        heading: { levels: [1, 2, 3, 4, 5, 6] },
      }),
      Markdown,
      HtmlTable.configure({ resizable: true }),
      TableRow,
      TableCell,
      TableHeader,
      Collaboration.configure({
        document: providerInstance.ydoc,
      }),
      CollaborationCaret.configure({
        provider: providerInstance.provider,
        user: {
          name: userName.value,
          color: getRandomColor(),
        },
      }),
    ],
  });

  editor.value.on('selectionUpdate', () => {
    const inTable = editor.value?.isActive('table') ?? false;
    emitter.emit('editor:isInTableChanged', inTable);
  });
}

function cleanup() {
  if (editor.value) {
    editor.value.destroy();
    editor.value = undefined;
  }
  if (providerInstance) {
    providerInstance.destroy();
    providerInstance = null;
  }
}

function getRandomColor() {
  const colors = [
    "#FF6B6B",
    "#4ECDC4",
    "#45B7D1",
    "#FFA07A",
    "#98D8C8",
    "#F7DC6F",
    "#BB8FCE",
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

function onInsertTable() {
  if (editor.value) {
    editor.value
      .chain()
      .focus()
      .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
      .run();
  }
}

function onAddColumnBefore() {
  editor.value?.chain().focus().addColumnBefore().run();
}

function onAddColumnAfter() {
  editor.value?.chain().focus().addColumnAfter().run();
}

function onAddRowBefore() {
  editor.value?.chain().focus().addRowBefore().run();
}

function onAddRowAfter() {
  editor.value?.chain().focus().addRowAfter().run();
}

function onDeleteRow() {
  editor.value?.chain().focus().deleteRow().run();
}

function onDeleteColumn() {
  editor.value?.chain().focus().deleteColumn().run();
}

function onMergeCells() {
  editor.value?.chain().focus().mergeCells().run();
}
function onSplitCells() {
  editor.value?.chain().focus().splitCell().run();
}
function onToggleBold() {
  editor.value?.chain().focus().toggleBold().run();
}
function onToggleItalic() {
  editor.value?.chain().focus().toggleItalic().run();
}
function onToggleH1() {
  editor.value?.chain().focus().toggleHeading({ level: 1 }).run();
}
function onToggleH2() {
  editor.value?.chain().focus().toggleHeading({ level: 2 }).run();
}
function onToggleH3() {
  editor.value?.chain().focus().toggleHeading({ level: 3 }).run();
}
function onToggleH4() {
  editor.value?.chain().focus().toggleHeading({ level: 4 }).run();
}
function onToggleH5() {
  editor.value?.chain().focus().toggleHeading({ level: 5 }).run();
}

onMounted(() => {
  emitter.on("editor:insertTable", onInsertTable);
  emitter.on("editor:addColumnBefore", onAddColumnBefore);
  emitter.on("editor:addColumnAfter", onAddColumnAfter);
  emitter.on("editor:addRowBefore", onAddRowBefore);
  emitter.on("editor:addRowAfter", onAddRowAfter);
  emitter.on("editor:deleteRow", onDeleteRow);
  emitter.on("editor:deleteColumn", onDeleteColumn);
  emitter.on("editor:mergeCells", onMergeCells);
  emitter.on("editor:splitCells", onSplitCells);
  emitter.on("editor:toggleBold", onToggleBold);
  emitter.on("editor:toggleItalic", onToggleItalic);
  emitter.on("editor:toggleH1", onToggleH1);
  emitter.on("editor:toggleH2", onToggleH2);
  emitter.on("editor:toggleH3", onToggleH3);
  emitter.on("editor:toggleH4", onToggleH4);
  emitter.on("editor:toggleH5", onToggleH5);
  if (props.docName && userName.value) {
    initEditor();
  }
});

watch(
  () => props.docName,
  (newDocName) => {
    if (newDocName && userName.value) {
      initEditor();
    }
  },
);

watch(userName, (newUserName) => {
  if (props.docName && newUserName) {
    initEditor();
  }
});

watch(
  () => appStore.viewMode,
  (newMode, oldMode) => {
    if (!editor.value) return;
    if (newMode === "markdown" && oldMode === "visual") {
      markdownText.value = editor.value.getMarkdown();
    } else if (newMode === "visual" && oldMode === "markdown") {
      editor.value.commands.setContent(markdownText.value, {
        contentType: "markdown",
      });
    }
  },
);

onBeforeUnmount(() => {
  emitter.off("editor:insertTable", onInsertTable);
  emitter.off("editor:addColumnBefore", onAddColumnBefore);
  emitter.off("editor:addColumnAfter", onAddColumnAfter);
  emitter.off("editor:addRowBefore", onAddRowBefore);
  emitter.off("editor:addRowAfter", onAddRowAfter);
  emitter.off("editor:deleteRow", onDeleteRow);
  emitter.off("editor:deleteColumn", onDeleteColumn);
  emitter.emit('editor:isInTableChanged', false);
  emitter.off("editor:splitCells", onSplitCells);
  emitter.off("editor:toggleBold", onToggleBold);
  emitter.off("editor:toggleItalic", onToggleItalic);
  emitter.off("editor:toggleH1", onToggleH1);
  emitter.off("editor:toggleH2", onToggleH2);
  emitter.off("editor:toggleH3", onToggleH3);
  emitter.off("editor:toggleH4", onToggleH4);
  emitter.off("editor:toggleH5", onToggleH5);
  cleanup();
});
</script>

<style scoped>
.document-editor {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.editor-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.editor-wrapper {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  background: white;
}

.editor-wrapper :deep(.tiptap) {
  outline: none;
  min-height: 100%;
}

.editor-wrapper :deep(.tiptap p) {
  margin: 0.5em 0;
}

.editor-wrapper :deep(.tiptap h1),
.editor-wrapper :deep(.tiptap h2),
.editor-wrapper :deep(.tiptap h3) {
  margin: 1em 0 0.5em;
}
/* Table styles */
.editor-wrapper :deep(.tiptap table) {
  border-collapse: collapse;
  table-layout: fixed;
  width: 100%;
  margin: 0;
  overflow: hidden;
}

.editor-wrapper :deep(.tiptap table td),
.editor-wrapper :deep(.tiptap table th) {
  border: 1px solid #ced4da;
  padding: 6px 10px;
  vertical-align: top;
  box-sizing: border-box;
  position: relative;
  min-width: 1em;
}

.editor-wrapper :deep(.tiptap table th) {
  background-color: #f1f3f5;
  font-weight: bold;
}

.editor-wrapper :deep(.tiptap table .selectedCell::after) {
  position: absolute;
  content: '';
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  background: rgba(200, 200, 255, 0.4);
  pointer-events: none;
  z-index: 2;
}

.editor-wrapper :deep(.tiptap table .column-resize-handle) {
  position: absolute;
  right: -2px;
  top: 0;
  bottom: -2px;
  width: 4px;
  background-color: #adf;
  pointer-events: none;
}

.editor-wrapper :deep(.tiptap .tableWrapper) {
  overflow-x: auto;
}

.editor-wrapper :deep(.tiptap.resize-cursor) {
  cursor: ew-resize;
  cursor: col-resize;
}
</style>