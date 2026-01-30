<script setup>
/**
 * 字段配置组件
 * 单个证书字段的完整配置项
 * 包含：文本输入、位置配置、样式配置、删除按钮（仅自定义字段）
 */
import { ref, computed } from 'vue'
import PositionConfig from './PositionConfig.vue'
import StyleConfig from './StyleConfig.vue'

// 定义 props
const props = defineProps({
  // 字段对象
  field: {
    type: Object,
    required: true
  }
})

// 定义 emits
const emit = defineEmits([
  'update:text',
  'update:position',
  'update:style',
  'delete'
])

/**
 * 是否展开高级配置（位置和样式）
 */
const isExpanded = ref(false)

/**
 * 切换展开状态
 */
const toggleExpanded = () => {
  isExpanded.value = !isExpanded.value
}

/**
 * 更新文本内容
 */
const updateText = (event) => {
  emit('update:text', event.target.value)
}

/**
 * 更新位置
 */
const updatePosition = (position) => {
  emit('update:position', position)
}

/**
 * 更新样式
 */
const updateStyle = (style) => {
  emit('update:style', style)
}

/**
 * 删除字段
 */
const deleteField = () => {
  if (confirm(`确定要删除"${props.field.label}"吗？`)) {
    emit('delete')
  }
}

/**
 * 是否为自定义字段
 */
const isCustomField = computed(() => !props.field.isFixed)

/**
 * 文本输入类型
 */
const inputType = computed(() => {
  if (props.field.id === 'completionDate') {
    return 'date'
  }
  return 'text'
})

/**
 * 当前值
 */
const currentValue = computed(() => {
  return props.field.text || ''
})

/**
 * 是否使用 textarea 输入
 * 自定义字段使用 textarea，固定字段使用 input
 */
const useTextarea = computed(() => {
  return !props.field.isFixed
})
</script>

<template>
  <div class="field-config">
    <!-- 字段基本信息行 -->
    <div class="field-header">
      <label class="field-label">{{ field.label }}</label>

      <!-- 文本输入 - 固定字段使用 input -->
      <input
        v-if="!useTextarea"
        :type="inputType"
        :value="currentValue"
        @input="updateText"
        :placeholder="field.placeholder"
        class="field-input"
      />

      <!-- 文本输入 - 自定义字段使用 textarea -->
      <textarea
        v-else
        :value="currentValue"
        @input="updateText"
        :placeholder="field.placeholder"
        class="field-textarea"
        rows="2"
      ></textarea>

      <!-- 展开/收起按钮 -->
      <button
        class="expand-button"
        :class="{ active: isExpanded }"
        @click="toggleExpanded"
        :title="isExpanded ? '收起配置' : '展开配置'"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <polyline
            :class="{ 'rotate-180': isExpanded }"
            points="6 9 12 15 18 9"
          ></polyline>
        </svg>
      </button>

      <!-- 删除按钮（仅自定义字段） -->
      <button
        v-if="isCustomField"
        class="delete-button"
        @click="deleteField"
        title="删除此项"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <polyline points="3 6 5 6 21 6"></polyline>
          <path
            d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
          ></path>
        </svg>
      </button>
    </div>

    <!-- 高级配置区域（位置和样式） -->
    <div v-if="isExpanded" class="field-advanced">
      <!-- 位置配置 -->
      <div class="config-section">
        <div class="config-title">位置调整</div>
        <PositionConfig
          :position="field.position"
          @update:position="updatePosition"
        />
      </div>

      <!-- 样式配置 -->
      <div class="config-section">
        <div class="config-title">样式设置</div>
        <StyleConfig
          :style="field.style"
          @update:style="updateStyle"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.field-config {
  background-color: #ffffff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  margin-bottom: 12px;
  overflow: hidden;
  transition: all 0.3s ease;
}

.field-header {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 10px 10px 12px;
  background-color: #ffffff;
}

.field-label {
  min-width: 60px;
  font-size: 13px;
  font-weight: 500;
  color: #34495e;
  flex-shrink: 0;
  padding-top: 6px;
  line-height: 1.4;
}

.field-input {
  flex: 1;
  min-width: 0;
  padding: 5px 8px;
  font-size: 13px;
  border: 1px solid #bdc3c7;
  border-radius: 4px;
  outline: none;
  transition: all 0.3s ease;
}

.field-textarea {
  flex: 1;
  min-width: 0;
  padding: 5px 8px;
  font-size: 13px;
  border: 1px solid #bdc3c7;
  border-radius: 4px;
  outline: none;
  transition: all 0.3s ease;
  resize: vertical;
  min-height: 32px;
  line-height: 1.4;
  font-family: inherit;
}

.field-input:focus,
.field-textarea:focus {
  border-color: #3498db;
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
}

.expand-button {
  width: 28px;
  min-width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #ecf0f1;
  border: 1px solid transparent;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.expand-button:hover {
  background-color: #d0d3d4;
}

.expand-button.active {
  background-color: #3498db;
  color: #ffffff;
}

.expand-button svg {
  transition: transform 0.3s ease;
}

.expand-button.active svg {
  transform: rotate(180deg);
}

.delete-button {
  width: 28px;
  min-width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fadbd8;
  border: 1px solid transparent;
  border-radius: 4px;
  color: #c0392b;
  cursor: pointer;
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.delete-button:hover {
  background-color: #e74c3c;
  color: #ffffff;
}

.field-advanced {
  padding: 12px 14px;
  background-color: #f8f9fa;
  border-top: 1px solid #e0e0e0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.config-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.config-title {
  font-size: 12px;
  font-weight: 500;
  color: #7f8c8d;
  padding-bottom: 4px;
  border-bottom: 1px solid #e0e0e0;
}

.rotate-180 {
  transform: rotate(180deg);
}
</style>
