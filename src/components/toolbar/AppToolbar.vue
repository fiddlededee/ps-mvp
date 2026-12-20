<template>
  <c-toolbar class="pl-4 pr-4">
    <template v-if="hasDocument && appStore.viewMode === 'visual'">
      <c-btn hint="Жирный" @click="toggleBold">
        <v-icon>mdi-format-bold</v-icon>
      </c-btn>
      <c-btn hint="Курсив" @click="toggleItalic">
        <v-icon>mdi-format-italic</v-icon>
      </c-btn>
      <v-divider vertical class="mx-2" />
      <c-btn hint="Заголовок 1" @click="toggleH1">
        <v-icon>mdi-format-header-1</v-icon>
      </c-btn>
      <c-btn hint="Заголовок 2" @click="toggleH2">
        <v-icon>mdi-format-header-2</v-icon>
      </c-btn>
      <c-btn hint="Заголовок 3" @click="toggleH3">
        <v-icon>mdi-format-header-3</v-icon>
      </c-btn>
      <c-btn hint="Заголовок 4" @click="toggleH4">
        <v-icon>mdi-format-header-4</v-icon>
      </c-btn>
      <c-btn hint="Заголовок 5" @click="toggleH5">
        <v-icon>mdi-format-header-5</v-icon>
      </c-btn>
      <v-divider vertical class="mx-2" />
    </template>
    <c-btn
      v-if="hasDocument && appStore.viewMode === 'visual'"
      @click="insertTable"
    >
      <v-icon>mdi-table</v-icon>
    </c-btn>
    <template v-if="hasDocument && appStore.viewMode === 'visual' && isInTable">
      <v-divider vertical class="mx-2" />
      <c-btn hint="Добавить колонку перед" @click="addColumnBefore">
        <v-icon>mdi-table-column-plus-before</v-icon>
      </c-btn>
      <c-btn hint="Добавить колонку после" @click="addColumnAfter">
        <v-icon>mdi-table-column-plus-after</v-icon>
      </c-btn>
      <c-btn hint="Добавить строку выше" @click="addRowBefore">
        <v-icon>mdi-table-row-plus-before</v-icon>
      </c-btn>
      <c-btn hint="Добавить строку ниже" @click="addRowAfter">
        <v-icon>mdi-table-row-plus-after</v-icon>
      </c-btn>
      <c-btn hint="Удалить строку" @click="deleteRow">
        <v-icon>mdi-table-row-remove</v-icon>
      </c-btn>
      <c-btn hint="Удалить столбец" @click="deleteColumn">
        <v-icon>mdi-table-column-remove</v-icon>
      </c-btn>
      <c-btn hint="Объединить ячейки" @click="mergeCells">
        <v-icon>mdi-table-merge-cells</v-icon>
      </c-btn>
      <c-btn hint="Разделить ячейки" @click="splitCells">
        <v-icon>mdi-table-split-cell</v-icon>
      </c-btn>
    </template>

    <v-spacer />
    <c-btn
      v-if="hasDocument"
      prepend-icon="mdi-language-markdown"
      @click="appStore.toggleViewMode"
    >
      {{
        appStore.viewMode === "visual" ? "Изменить как MD" : "Принять изменения"
      }}
    </c-btn>
    <c-btn prepend-icon="mdi-account-edit" @click="showUserNameDialog = true">
      <span v-if="userStore.isUserNameSet">
        {{ userStore.userName }}
      </span>
      <span v-else> Указать имя </span>
    </c-btn>

    <user-name-dialog v-model="showUserNameDialog" />
  </c-toolbar>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import { emitter } from "@/utils/emitter";
import { useRoute } from "vue-router";
import { useUserStore } from "@/stores/user";
import { useAppStore } from "@/stores/app";
import CToolbar from "@/components/shared/CToolbar.vue";
import CBtn from "@/components/shared/CBtn.vue";
import UserNameDialog from "@/components/user/UserNameDialog.vue";

const route = useRoute();
const userStore = useUserStore();
const appStore = useAppStore();
const showUserNameDialog = ref(false);
const isInTable = ref(false);

function onIsInTableChanged(inTable: boolean) {
  isInTable.value = inTable;
}

const hasDocument = computed(() => !!route.params.docName);

function insertTable() {
  emitter.emit("editor:insertTable");
}

function addColumnBefore() {
  emitter.emit("editor:addColumnBefore");
}

function addColumnAfter() {
  emitter.emit("editor:addColumnAfter");
}

function addRowBefore() {
  emitter.emit("editor:addRowBefore");
}

function addRowAfter() {
  emitter.emit("editor:addRowAfter");
}

function deleteRow() {
  emitter.emit("editor:deleteRow");
}

function deleteColumn() {
  emitter.emit("editor:deleteColumn");
}

function mergeCells() {
  emitter.emit("editor:mergeCells");
}
function splitCells() {
  emitter.emit("editor:splitCells");
}
function toggleBold() {
  emitter.emit("editor:toggleBold");
}
function toggleItalic() {
  emitter.emit("editor:toggleItalic");
}
function toggleH1() {
  emitter.emit("editor:toggleH1");
}
function toggleH2() {
  emitter.emit("editor:toggleH2");
}
function toggleH3() {
  emitter.emit("editor:toggleH3");
}
function toggleH4() {
  emitter.emit("editor:toggleH4");
}
function toggleH5() {
  emitter.emit("editor:toggleH5");
}

onMounted(() => {
  emitter.on('editor:isInTableChanged', onIsInTableChanged);
});

onBeforeUnmount(() => {
  emitter.off('editor:isInTableChanged', onIsInTableChanged);
});
</script>