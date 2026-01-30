<script setup>
/**
 * 样式配置组件
 * 用于配置文字的字体、字号、颜色等样式
 */
import { computed } from 'vue'

// 定义 props
const props = defineProps({
  // 当前样式配置
  style: {
    type: Object,
    required: true,
    default: () => ({
      fontSize: 16,
      fontFamily: 'Microsoft YaHei',
      color: '#2c3e50',
      fontWeight: 'normal',
      fontStyle: 'normal',
      width: 'auto',
      textIndent: 0
    })
  }
})

// 定义 emits
const emit = defineEmits(['update:style'])

/**
 * 可用的字体选项
 */
const fontFamilies = [
  { label: '微软雅黑', value: 'Microsoft YaHei' },
  { label: '宋体', value: 'SimSun' },
  { label: '黑体', value: 'SimHei' },
  { label: '楷体', value: 'KaiTi' },
  { label: 'Georgia', value: 'Georgia' },
  { label: 'Arial', value: 'Arial' },
  { label: 'Times New Roman', value: 'Times New Roman' }
]

/**
 * 字重选项
 */
const fontWeightOptions = [
  { label: '正常', value: 'normal' },
  { label: '加粗', value: 'bold' },
  { label: '较细', value: '300' },
  { label: '中等', value: '500' },
  { label: '较粗', value: '600' }
]

/**
 * 字体样式选项
 */
const fontStyleOptions = [
  { label: '正常', value: 'normal' },
  { label: '斜体', value: 'italic' }
]

/**
 * 更新样式
 * @param {string} key - 样式属性名
 * @param {any} value - 新值
 */
const updateStyle = (key, value) => {
  emit('update:style', { ...props.style, [key]: value })
}

/**
 * 当前字体显示值
 */
const currentFontFamilyLabel = computed(() => {
  const font = fontFamilies.find(f => f.value === props.style.fontFamily)
  return font ? font.label : props.style.fontFamily
})
</script>

<template>
  <div class="style-config">
    <!-- 字体选择 -->
    <div class="style-item">
      <label class="style-label">字体</label>
      <div class="style-value">
        <select
          :value="style.fontFamily"
          @change="updateStyle('fontFamily', $event.target.value)"
          class="style-select"
        >
          <option
            v-for="font in fontFamilies"
            :key="font.value"
            :value="font.value"
          >
            {{ font.label }}
          </option>
        </select>
      </div>
    </div>

    <!-- 字号配置 -->
    <div class="style-item">
      <label class="style-label">
        字号
        <span class="value-badge">{{ style.fontSize }}px</span>
      </label>
      <div class="style-value">
        <input
          type="range"
          :value="style.fontSize"
          @input="updateStyle('fontSize', Number($event.target.value))"
          min="12"
          max="72"
          step="1"
          class="style-slider"
        />
        <input
          type="number"
          :value="style.fontSize"
          @input="updateStyle('fontSize', Number($event.target.value))"
          min="12"
          max="72"
          step="1"
          class="style-number"
        />
      </div>
    </div>

    <!-- 颜色配置 -->
    <div class="style-item">
      <label class="style-label">
        颜色
        <span
          class="color-preview"
          :style="{ backgroundColor: style.color }"
        ></span>
      </label>
      <div class="style-value">
        <input
          type="color"
          :value="style.color"
          @input="updateStyle('color', $event.target.value)"
          class="color-picker"
        />
        <input
          type="text"
          :value="style.color"
          @input="updateStyle('color', $event.target.value)"
          class="color-text"
          placeholder="#2c3e50"
        />
      </div>
    </div>

    <!-- 字重配置 -->
    <div class="style-item">
      <label class="style-label">字重</label>
      <div class="style-value">
        <div class="button-group">
          <button
            v-for="option in fontWeightOptions"
            :key="option.value"
            class="style-button"
            :class="{ active: style.fontWeight === option.value }"
            @click="updateStyle('fontWeight', option.value)"
          >
            {{ option.label }}
          </button>
        </div>
      </div>
    </div>

    <!-- 字体样式配置 -->
    <div class="style-item">
      <label class="style-label">样式</label>
      <div class="style-value">
        <div class="button-group">
          <button
            v-for="option in fontStyleOptions"
            :key="option.value"
            class="style-button"
            :class="{ active: style.fontStyle === option.value }"
            @click="updateStyle('fontStyle', option.value)"
          >
            {{ option.label }}
          </button>
        </div>
      </div>
    </div>

    <!-- 宽度配置 -->
    <div class="style-item">
      <label class="style-label">
        宽度
        <span class="value-badge">{{ style.width || 'auto' }}</span>
      </label>
      <div class="style-value">
        <div class="button-group">
          <button
            class="style-button"
            :class="{ active: !style.width || style.width === 'auto' }"
            @click="updateStyle('width', 'auto')"
          >
            自动
          </button>
          <button
            class="style-button"
            :class="{ active: style.width === 'fit-content' }"
            @click="updateStyle('width', 'fit-content')"
          >
            适应内容
          </button>
        </div>
        <input
          type="number"
          :value="style.width && style.width !== 'auto' && style.width !== 'fit-content' ? parseInt(style.width) : ''"
          @input="updateStyle('width', $event.target.value ? `${$event.target.value}px` : 'auto')"
          placeholder="自定义px"
          class="style-number-small"
          min="100"
          max="2000"
        />
      </div>
    </div>

    <!-- 首行缩进配置 -->
    <div class="style-item">
      <label class="style-label">
        首行缩进
        <span class="value-badge">{{ style.textIndent }}px</span>
      </label>
      <div class="style-value">
        <input
          type="range"
          :value="style.textIndent || 0"
          @input="updateStyle('textIndent', Number($event.target.value))"
          min="0"
          max="100"
          step="2"
          class="style-slider"
        />
        <input
          type="number"
          :value="style.textIndent || 0"
          @input="updateStyle('textIndent', Number($event.target.value))"
          min="0"
          max="100"
          step="2"
          class="style-number"
        />
        <div class="button-group">
          <button
            class="style-button-small"
            @click="updateStyle('textIndent', 0)"
          >
            无
          </button>
          <button
            class="style-button-small"
            :class="{ active: style.textIndent === 32 }"
            @click="updateStyle('textIndent', 32)"
          >
            2字符
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.style-config {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px;
  background-color: #f8f9fa;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
}

.style-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
}

.style-label {
  min-width: 50px;
  font-size: 12px;
  font-weight: 500;
  color: #34495e;
  display: flex;
  align-items: center;
  gap: 6px;
}

.value-badge {
  font-size: 10px;
  padding: 2px 6px;
  background-color: #e0e0e0;
  border-radius: 3px;
  color: #7f8c8d;
}

.color-preview {
  width: 16px;
  height: 16px;
  border-radius: 3px;
  border: 1px solid #bdc3c7;
}

.style-value {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 6px;
}

.style-select {
  flex: 1;
  padding: 4px 6px;
  font-size: 12px;
  border: 1px solid #bdc3c7;
  border-radius: 3px;
  background-color: #ffffff;
  outline: none;
}

.style-select:focus {
  border-color: #3498db;
}

.style-slider {
  flex: 1;
  height: 4px;
  background-color: #d0d3d4;
  border-radius: 2px;
  outline: none;
  -webkit-appearance: none;
}

.style-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 12px;
  height: 12px;
  background-color: #3498db;
  border-radius: 50%;
  cursor: pointer;
}

.style-slider::-moz-range-thumb {
  width: 12px;
  height: 12px;
  background-color: #3498db;
  border-radius: 50%;
  cursor: pointer;
  border: none;
}

.style-number {
  width: 50px;
  padding: 4px 6px;
  font-size: 12px;
  border: 1px solid #bdc3c7;
  border-radius: 3px;
  text-align: center;
  outline: none;
}

.style-number:focus {
  border-color: #3498db;
}

.style-number-small {
  width: 70px;
  padding: 4px 6px;
  font-size: 11px;
  border: 1px solid #bdc3c7;
  border-radius: 3px;
  text-align: center;
  outline: none;
}

.style-number-small:focus {
  border-color: #3498db;
}

.color-picker {
  width: 32px;
  height: 28px;
  padding: 0;
  border: 1px solid #bdc3c7;
  border-radius: 3px;
  cursor: pointer;
  background: none;
}

.color-picker::-webkit-color-swatch-wrapper {
  padding: 0;
}

.color-picker::-webkit-color-swatch {
  border: none;
  border-radius: 2px;
}

.color-text {
  flex: 1;
  padding: 4px 6px;
  font-size: 12px;
  border: 1px solid #bdc3c7;
  border-radius: 3px;
  outline: none;
  text-transform: uppercase;
}

.color-text:focus {
  border-color: #3498db;
}

.button-group {
  display: flex;
  gap: 4px;
  flex: 1;
}

.style-button {
  flex: 1;
  padding: 4px 8px;
  font-size: 11px;
  color: #7f8c8d;
  background-color: #ecf0f1;
  border: 1px solid transparent;
  border-radius: 3px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.style-button:hover {
  background-color: #d0d3d4;
  color: #2c3e50;
}

.style-button.active {
  background-color: #3498db;
  color: #ffffff;
  border-color: #2980b9;
}

.style-button-small {
  padding: 4px 8px;
  font-size: 11px;
  color: #7f8c8d;
  background-color: #ecf0f1;
  border: 1px solid transparent;
  border-radius: 3px;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.style-button-small:hover {
  background-color: #d0d3d4;
  color: #2c3e50;
}

.style-button-small.active {
  background-color: #3498db;
  color: #ffffff;
  border-color: #2980b9;
}
</style>
