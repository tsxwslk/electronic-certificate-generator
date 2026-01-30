<script setup>
/**
 * 证书尺寸配置组件
 * 用于调整证书的宽度和高度
 */
import { computed } from 'vue'

// 定义 props
const props = defineProps({
  // 证书尺寸
  certificateSize: {
    type: Object,
    required: true,
    default: () => ({
      width: 800,
      height: 566
    })
  }
})

// 定义 emits
const emit = defineEmits(['update:certificate-size'])

/**
 * 预设尺寸选项
 */
const presetSizes = [
  {
    name: 'A4 横版',
    width: 1131,
    height: 800,
    description: '标准 A4 横版 (297mm × 210mm)'
  },
  {
    name: 'A4 竖版',
    width: 800,
    height: 1131,
    description: '标准 A4 竖版 (210mm × 297mm)'
  },
  {
    name: 'A3 横版',
    width: 1587,
    height: 1123,
    description: '标准 A3 横版 (420mm × 297mm)'
  },
  {
    name: '16K',
    width: 850,
    height: 606,
    description: '16K 纸张 (185mm × 260mm)'
  },
  {
    name: '自定义',
    width: 800,
    height: 566,
    description: '自定义尺寸'
  }
]

/**
 * 当前选中的预设
 */
const selectedPreset = computed(() => {
  const { width, height } = props.certificateSize
  const found = presetSizes.find(
    preset => preset.width === width && preset.height === height
  )
  return found || presetSizes[presetSizes.length - 1] // 默认选中"自定义"
})

/**
 * 是否为自定义尺寸
 */
const isCustom = computed(() => {
  return selectedPreset.value.name === '自定义'
})

/**
 * 应用预设尺寸
 */
const applyPreset = (preset) => {
  emit('update:certificate-size', preset.width, preset.height)
}

/**
 * 更新宽度
 */
const updateWidth = (value) => {
  emit('update:certificate-size', Number(value), props.certificateSize.height)
}

/**
 * 更新高度
 */
const updateHeight = (value) => {
  emit('update:certificate-size', props.certificateSize.width, Number(value))
}

/**
 * 计算宽高比
 */
const aspectRatio = computed(() => {
  return (props.certificateSize.width / props.certificateSize.height).toFixed(2)
})
</script>

<template>
  <div class="size-config">
    <!-- 配置标题 -->
    <div class="config-header">
      <h4>证书尺寸</h4>
      <p class="subtitle">调整证书的大小</p>
    </div>

    <!-- 预设尺寸选项 -->
    <div class="preset-section">
      <div class="section-label">快速选择:</div>
      <div class="preset-buttons">
        <button
          v-for="preset in presetSizes"
          :key="preset.name"
          class="preset-button"
          :class="{ active: selectedPreset.name === preset.name }"
          @click="applyPreset(preset)"
        >
          <div class="preset-name">{{ preset.name }}</div>
          <div class="preset-desc">{{ preset.description }}</div>
        </button>
      </div>
    </div>

    <!-- 自定义尺寸输入 -->
    <div class="custom-section">
      <div class="section-label">自定义尺寸 (像素):</div>

      <div class="size-inputs">
        <!-- 宽度输入 -->
        <div class="input-group">
          <label class="input-label">
            宽度
            <span class="value-display">{{ certificateSize.width }}px</span>
          </label>
          <input
            type="number"
            :value="certificateSize.width"
            @input="updateWidth($event.target.value)"
            min="400"
            max="2000"
            step="1"
            class="size-input"
          />
          <input
            type="range"
            :value="certificateSize.width"
            @input="updateWidth($event.target.value)"
            min="400"
            max="2000"
            step="10"
            class="range-input"
          />
        </div>

        <!-- 高度输入 -->
        <div class="input-group">
          <label class="input-label">
            高度
            <span class="value-display">{{ certificateSize.height }}px</span>
          </label>
          <input
            type="number"
            :value="certificateSize.height"
            @input="updateHeight($event.target.value)"
            min="300"
            max="1500"
            step="1"
            class="size-input"
          />
          <input
            type="range"
            :value="certificateSize.height"
            @input="updateHeight($event.target.value)"
            min="300"
            max="1500"
            step="10"
            class="range-input"
          />
        </div>
      </div>

      <!-- 宽高比显示 -->
      <div class="aspect-ratio">
        <span class="ratio-label">宽高比:</span>
        <span class="ratio-value">{{ aspectRatio }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.size-config {
  width: 100%;
  padding: 16px;
  background-color: #f8f9fa;
  border-radius: 8px;
  margin-bottom: 16px;
}

.config-header {
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #e0e0e0;
}

.config-header h4 {
  font-size: 16px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0 0 4px 0;
}

.subtitle {
  font-size: 12px;
  color: #7f8c8d;
  margin: 0;
}

.section-label {
  font-size: 13px;
  font-weight: 500;
  color: #34495e;
  margin-bottom: 10px;
}

/* 预设按钮 */
.preset-section {
  margin-bottom: 16px;
}

.preset-buttons {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.preset-button {
  padding: 10px 12px;
  background-color: #ffffff;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: left;
}

.preset-button:hover {
  border-color: #bdc3c7;
  background-color: #f8f9fa;
}

.preset-button.active {
  border-color: #3498db;
  background-color: #ebf5fb;
}

.preset-name {
  font-size: 13px;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 2px;
}

.preset-desc {
  font-size: 11px;
  color: #7f8c8d;
}

/* 自定义尺寸 */
.custom-section {
  padding-top: 16px;
  border-top: 1px solid #e0e0e0;
}

.size-inputs {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.input-label {
  font-size: 12px;
  font-weight: 500;
  color: #34495e;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.value-display {
  font-size: 11px;
  color: #7f8c8d;
  background-color: #e0e0e0;
  padding: 2px 6px;
  border-radius: 3px;
}

.size-input {
  width: 100%;
  padding: 6px 8px;
  font-size: 12px;
  border: 1px solid #bdc3c7;
  border-radius: 4px;
  outline: none;
}

.size-input:focus {
  border-color: #3498db;
}

.range-input {
  width: 100%;
  height: 4px;
  background-color: #d0d3d4;
  border-radius: 2px;
  outline: none;
  -webkit-appearance: none;
}

.range-input::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 14px;
  height: 14px;
  background-color: #3498db;
  border-radius: 50%;
  cursor: pointer;
}

.range-input::-moz-range-thumb {
  width: 14px;
  height: 14px;
  background-color: #3498db;
  border-radius: 50%;
  cursor: pointer;
  border: none;
}

.aspect-ratio {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 12px;
  padding: 8px 12px;
  background-color: #ffffff;
  border-radius: 4px;
  border: 1px solid #e0e0e0;
}

.ratio-label {
  font-size: 12px;
  color: #7f8c8d;
}

.ratio-value {
  font-size: 13px;
  font-weight: 600;
  color: #3498db;
}
</style>
