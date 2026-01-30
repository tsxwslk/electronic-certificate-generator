<script setup>
/**
 * 证书尺寸配置组件
 * 用于调整证书的宽度和高度
 * 支持像素和毫米两种单位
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
 * 单位转换常量
 * 基于 96 DPI (屏幕显示标准)
 * 1 inch = 25.4 mm = 96 px
 */
const PX_TO_MM = 0.264583 // 1 px = 0.264583 mm
const MM_TO_PX = 3.7795   // 1 mm = 3.7795 px

/**
 * 像素转毫米
 * @param {number} px - 像素值
 * @returns {number} 毫米值
 */
const pxToMm = (px) => {
  return Math.round(px * PX_TO_MM * 10) / 10
}

/**
 * 毫米转像素
 * @param {number} mm - 毫米值
 * @returns {number} 像素值
 */
const mmToPx = (mm) => {
  return Math.round(mm * MM_TO_PX)
}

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
 * 更新宽度（像素）
 */
const updateWidth = (value) => {
  emit('update:certificate-size', Number(value), props.certificateSize.height)
}

/**
 * 更新高度（像素）
 */
const updateHeight = (value) => {
  emit('update:certificate-size', props.certificateSize.width, Number(value))
}

/**
 * 更新宽度（毫米）
 */
const updateWidthMm = (value) => {
  const pxValue = mmToPx(Number(value))
  emit('update:certificate-size', pxValue, props.certificateSize.height)
}

/**
 * 更新高度（毫米）
 */
const updateHeightMm = (value) => {
  const pxValue = mmToPx(Number(value))
  emit('update:certificate-size', props.certificateSize.width, pxValue)
}

/**
 * 计算宽高比
 */
const aspectRatio = computed(() => {
  return (props.certificateSize.width / props.certificateSize.height).toFixed(2)
})

/**
 * 当前宽度的毫米值
 */
const widthMm = computed(() => {
  return pxToMm(props.certificateSize.width)
})

/**
 * 当前高度的毫米值
 */
const heightMm = computed(() => {
  return pxToMm(props.certificateSize.height)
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
          v-for="preset in presetSizes.slice(0, 4)"
          :key="preset.name"
          class="preset-button"
          :class="{ active: selectedPreset.name === preset.name }"
          @click="applyPreset(preset)"
        >
          <div class="preset-name">{{ preset.name }}</div>
          <div class="preset-desc">{{ preset.description }}</div>
        </button>
      </div>
      <!-- 自定义单独一行 -->
      <button
        class="preset-button custom-preset"
        :class="{ active: isCustom }"
        @click="applyPreset(presetSizes[4])"
      >
        <div class="preset-name">自定义</div>
        <div class="preset-desc">自定义尺寸</div>
      </button>
    </div>

    <!-- 自定义尺寸输入（仅在选择自定义时显示） -->
    <div v-if="isCustom" class="custom-section">
      <div class="section-label">自定义尺寸:</div>

      <div class="size-inputs-row">
        <!-- 宽度输入 -->
        <div class="input-group-inline">
          <label class="input-label-inline">
            宽度
            <span class="value-display-inline">
              {{ certificateSize.width }}px / {{ widthMm }}mm
            </span>
          </label>

          <div class="units-row">
            <!-- 像素输入 -->
            <div class="unit-input-group-inline">
              <div class="unit-input-label">
                <span class="unit-badge px">PX</span>
                <!-- <span>像素</span> -->
              </div>
              <input
                type="number"
                :value="certificateSize.width"
                @input="updateWidth($event.target.value)"
                min="400"
                max="2000"
                step="1"
                class="size-input-small"
              />
              <input
                type="range"
                :value="certificateSize.width"
                @input="updateWidth($event.target.value)"
                min="400"
                max="2000"
                step="10"
                class="range-input-small"
              />
            </div>

            <!-- 毫米输入 -->
            <div class="unit-input-group-inline">
              <div class="unit-input-label">
                <span class="unit-badge mm">MM</span>
                <!-- <span>毫米</span> -->
              </div>
              <input
                type="number"
                :value="widthMm"
                @input="updateWidthMm($event.target.value)"
                min="100"
                max="530"
                step="1"
                class="size-input-small"
              />
              <input
                type="range"
                :value="widthMm"
                @input="updateWidthMm($event.target.value)"
                min="100"
                max="530"
                step="1"
                class="range-input-small"
              />
            </div>
          </div>
        </div>

        <!-- 高度输入 -->
        <div class="input-group-inline">
          <label class="input-label-inline">
            高度
            <span class="value-display-inline">
              {{ certificateSize.height }}px / {{ heightMm }}mm
            </span>
          </label>

          <div class="units-row">
            <!-- 像素输入 -->
            <div class="unit-input-group-inline">
              <div class="unit-input-label">
                <span class="unit-badge px">PX</span>
                <!-- <span>像素</span> -->
              </div>
              <input
                type="number"
                :value="certificateSize.height"
                @input="updateHeight($event.target.value)"
                min="300"
                max="1500"
                step="1"
                class="size-input-small"
              />
              <input
                type="range"
                :value="certificateSize.height"
                @input="updateHeight($event.target.value)"
                min="300"
                max="1500"
                step="10"
                class="range-input-small"
              />
            </div>

            <!-- 毫米输入 -->
            <div class="unit-input-group-inline">
              <div class="unit-input-label">
                <span class="unit-badge mm">MM</span>
                <!-- <span>毫米</span> -->
              </div>
              <input
                type="number"
                :value="heightMm"
                @input="updateHeightMm($event.target.value)"
                min="80"
                max="400"
                step="1"
                class="size-input-small"
              />
              <input
                type="range"
                :value="heightMm"
                @input="updateHeightMm($event.target.value)"
                min="80"
                max="400"
                step="1"
                class="range-input-small"
              />
            </div>
          </div>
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
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin-bottom: 8px;
}

.preset-button {
  padding: 10px 8px;
  background-color: #ffffff;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
}

.custom-preset {
  width: 100%;
  grid-column: 1 / -1;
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
  font-size: 12px;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 2px;
}

.preset-desc {
  font-size: 10px;
  color: #7f8c8d;
  line-height: 1.3;
}

/* 自定义尺寸 */
.custom-section {
  padding-top: 16px;
  border-top: 1px solid #e0e0e0;
}

.size-inputs-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.input-group-inline {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.input-label-inline {
  font-size: 12px;
  font-weight: 500;
  color: #34495e;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.value-display-inline {
  font-size: 11px;
  color: #7f8c8d;
  background-color: #e0e0e0;
  padding: 2px 6px;
  border-radius: 3px;
}

.units-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.unit-input-group-inline {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px;
  background-color: #ffffff;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
}

.unit-input-group-inline {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px;
  background-color: #ffffff;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
}

.unit-input-label {
  font-size: 11px;
  color: #7f8c8d;
  display: flex;
  align-items: center;
  gap: 6px;
}

.unit-badge {
  font-size: 10px;
  padding: 3px 8px;
  border-radius: 4px;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.unit-badge.px {
  background-color: #e8f4f8;
  color: #2980b9;
}

.unit-badge.mm {
  background-color: #fef5e7;
  color: #d35400;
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

.size-input-small {
  width: 100%;
  padding: 4px 6px;
  font-size: 11px;
  border: 1px solid #bdc3c7;
  border-radius: 3px;
  outline: none;
}

.size-input-small:focus {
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

.range-input-small {
  width: 100%;
  height: 3px;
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

.range-input-small::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 12px;
  height: 12px;
  background-color: #3498db;
  border-radius: 50%;
  cursor: pointer;
}

.range-input-small::-moz-range-thumb {
  width: 12px;
  height: 12px;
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

/* 响应式设计 */
@media (max-width: 768px) {
  .preset-buttons {
    grid-template-columns: repeat(2, 1fr);
  }

  .size-inputs-row {
    grid-template-columns: 1fr;
  }

  .units-row {
    grid-template-columns: 1fr;
  }
}
</style>
