<script setup>
/**
 * 位置配置组件
 * 用于配置文字元素在证书上的位置
 */
import { computed } from 'vue'

// 定义 props
const props = defineProps({
  // 位置配置
  position: {
    type: Object,
    required: true,
    default: () => ({
      top: 50,
      left: 50
    })
  }
})

// 定义 emits
const emit = defineEmits(['update:position'])

/**
 * 更新位置
 * @param {string} axis - 坐标轴 ('top' | 'left')
 * @param {number} value - 新值
 */
const updatePosition = (axis, value) => {
  emit('update:position', { ...props.position, [axis]: Number(value) })
}

/**
 * 当前位置显示文本
 */
const positionText = computed(() => {
  return `上: ${props.position.top}%, 左: ${props.position.left}%`
})
</script>

<template>
  <div class="position-config">
    <!-- 位置显示 -->
    <div class="position-display">
      <span class="position-label">位置</span>
      <span class="position-values">{{ positionText }}</span>
    </div>

    <!-- Top 位置调整 -->
    <div class="position-item">
      <label class="position-label-inline">
        上
        <span class="value-badge-small">{{ position.top }}%</span>
      </label>
      <div class="position-controls">
        <input
          type="range"
          :value="position.top"
          @input="updatePosition('top', $event.target.value)"
          min="0"
          max="100"
          step="1"
          class="position-slider"
        />
        <input
          type="number"
          :value="position.top"
          @input="updatePosition('top', $event.target.value)"
          min="0"
          max="100"
          step="1"
          class="position-number"
        />
      </div>
    </div>

    <!-- Left 位置调整 -->
    <div class="position-item">
      <label class="position-label-inline">
        左
        <span class="value-badge-small">{{ position.left }}%</span>
      </label>
      <div class="position-controls">
        <input
          type="range"
          :value="position.left"
          @input="updatePosition('left', $event.target.value)"
          min="0"
          max="100"
          step="1"
          class="position-slider"
        />
        <input
          type="number"
          :value="position.left"
          @input="updatePosition('left', $event.target.value)"
          min="0"
          max="100"
          step="1"
          class="position-number"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.position-config {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px;
  background-color: #f8f9fa;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
}

.position-display {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 6px;
  border-bottom: 1px solid #e0e0e0;
  margin-bottom: 2px;
}

.position-label {
  font-size: 12px;
  font-weight: 500;
  color: #34495e;
}

.position-values {
  font-size: 11px;
  color: #7f8c8d;
  background-color: #e0e0e0;
  padding: 2px 6px;
  border-radius: 3px;
}

.position-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.position-label-inline {
  min-width: 50px;
  font-size: 12px;
  font-weight: 500;
  color: #34495e;
  display: flex;
  align-items: center;
  gap: 4px;
}

.value-badge-small {
  font-size: 10px;
  padding: 2px 4px;
  background-color: #e0e0e0;
  border-radius: 3px;
  color: #7f8c8d;
}

.position-controls {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 6px;
}

.position-slider {
  flex: 1;
  height: 3px;
  background-color: #d0d3d4;
  border-radius: 2px;
  outline: none;
  -webkit-appearance: none;
}

.position-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 12px;
  height: 12px;
  background-color: #3498db;
  border-radius: 50%;
  cursor: pointer;
}

.position-slider::-moz-range-thumb {
  width: 12px;
  height: 12px;
  background-color: #3498db;
  border-radius: 50%;
  cursor: pointer;
  border: none;
}

.position-number {
  width: 45px;
  padding: 4px 6px;
  font-size: 12px;
  border: 1px solid #bdc3c7;
  border-radius: 3px;
  text-align: center;
  outline: none;
}

.position-number:focus {
  border-color: #3498db;
}
</style>
