<script setup>
/**
 * 位置调整控件组件
 * 用于调整证书上文字元素的位置和样式
 */
import { computed, watch } from 'vue'

// 定义 props
const props = defineProps({
  // 当前选中的元素键名
  selectedElement: {
    type: String,
    default: null
  },
  // 当前元素的位置配置
  position: {
    type: Object,
    default: () => ({
      top: 50,
      left: 50,
      fontSize: 16,
      color: '#000000'
    })
  }
})

// 定义 emits
const emit = defineEmits(['update:position'])

/**
 * 本地表单数据
 * 用于双向绑定用户输入
 */
const localPosition = computed({
  get: () => props.position,
  set: (value) => emit('update:position', value)
})

/**
 * 更新位置配置的某个属性
 * @param {string} key - 属性键名
 * @param {string|number} value - 新值
 */
const updateField = (key, value) => {
  const newPosition = { ...localPosition.value }
  // 对于数字类型，转换为数值
  if (key !== 'color') {
    value = Number(value)
  }
  newPosition[key] = value
  emit('update:position', newPosition)
}

/**
 * 常用颜色预设
 */
const colorPresets = [
  '#2c3e50', // 深蓝灰
  '#8b7355', // 棕色
  '#c0392b', // 深红
  '#27ae60', // 绿色
  '#2980b9', // 蓝色
  '#000000', // 黑色
  '#7f8c8d'  // 灰色
]
</script>

<template>
  <div class="position-control">
    <!-- 控件标题 -->
    <div class="control-header">
      <h4>位置调整</h4>
      <p class="subtitle" v-if="selectedElement">
        当前编辑: {{ selectedElement }}
      </p>
      <p class="subtitle" v-else>
        请选择要编辑的元素
      </p>
    </div>

    <!-- 控件表单 -->
    <div class="control-form" v-if="position">
      <!-- 垂直位置 -->
      <div class="form-group">
        <label class="form-label">
          垂直位置 (Top)
          <span class="value-display">{{ position.top }}%</span>
        </label>
        <input
          type="range"
          :value="position.top"
          @input="updateField('top', $event.target.value)"
          min="0"
          max="100"
          step="1"
          class="range-input"
        />
      </div>

      <!-- 水平位置 -->
      <div class="form-group">
        <label class="form-label">
          水平位置 (Left)
          <span class="value-display">{{ position.left }}%</span>
        </label>
        <input
          type="range"
          :value="position.left"
          @input="updateField('left', $event.target.value)"
          min="0"
          max="100"
          step="1"
          class="range-input"
        />
      </div>

      <!-- 字体大小 -->
      <div class="form-group">
        <label class="form-label">
          字体大小
          <span class="value-display">{{ position.fontSize }}px</span>
        </label>
        <input
          type="range"
          :value="position.fontSize"
          @input="updateField('fontSize', $event.target.value)"
          min="12"
          max="72"
          step="1"
          class="range-input"
        />
      </div>

      <!-- 字体颜色 -->
      <div class="form-group">
        <label class="form-label">字体颜色</label>
        <div class="color-picker-wrapper">
          <!-- 颜色预设 -->
          <div class="color-presets">
            <div
              v-for="color in colorPresets"
              :key="color"
              class="color-preset"
              :class="{ active: position.color === color }"
              :style="{ backgroundColor: color }"
              @click="updateField('color', color)"
            ></div>
          </div>
          <!-- 自定义颜色选择器 -->
          <input
            type="color"
            :value="position.color"
            @input="updateField('color', $event.target.value)"
            class="color-input"
          />
        </div>
      </div>
    </div>

    <!-- 空状态提示 -->
    <div class="empty-state" v-else>
      <p>点击右侧证书上的文字元素进行编辑</p>
    </div>
  </div>
</template>

<style scoped>
.position-control {
  width: 100%;
  padding: 16px;
  background-color: #f8f9fa;
  border-radius: 8px;
  margin-top: 16px;
}

.control-header {
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid #e0e0e0;
}

.control-header h4 {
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

.control-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-label {
  font-size: 13px;
  font-weight: 500;
  color: #34495e;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.value-display {
  font-size: 12px;
  color: #7f8c8d;
  background-color: #e0e0e0;
  padding: 2px 8px;
  border-radius: 4px;
}

.range-input {
  width: 100%;
  height: 6px;
  background-color: #d0d3d4;
  border-radius: 3px;
  outline: none;
  -webkit-appearance: none;
}

.range-input::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 16px;
  height: 16px;
  background-color: #3498db;
  border-radius: 50%;
  cursor: pointer;
  transition: background-color 0.2s;
}

.range-input::-webkit-slider-thumb:hover {
  background-color: #2980b9;
}

.range-input::-moz-range-thumb {
  width: 16px;
  height: 16px;
  background-color: #3498db;
  border-radius: 50%;
  cursor: pointer;
  border: none;
}

.color-picker-wrapper {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.color-presets {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.color-preset {
  width: 28px;
  height: 28px;
  border-radius: 4px;
  cursor: pointer;
  border: 2px solid transparent;
  transition: all 0.2s;
}

.color-preset:hover {
  transform: scale(1.1);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.color-preset.active {
  border-color: #3498db;
  box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.3);
}

.color-input {
  width: 100%;
  height: 36px;
  border: 1px solid #bdc3c7;
  border-radius: 4px;
  cursor: pointer;
  padding: 2px;
}

.empty-state {
  text-align: center;
  padding: 40px 20px;
  color: #95a5a6;
  font-size: 13px;
}
</style>
