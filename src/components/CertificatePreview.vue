<script setup>
/**
 * 证书预览组件（重构版）
 * 支持新的字段数据结构
 * 动态渲染所有字段（固定字段 + 自定义字段）
 */
import { computed } from 'vue'

// 定义 props
const props = defineProps({
  // 证书字段数据
  fields: {
    type: Array,
    required: true
  },
  // 模板状态
  templateState: {
    type: Object,
    required: true
  },
  // 获取字段样式的方法
  getFieldStyle: {
    type: Function,
    required: true
  },
  // 获取字段显示文本的方法
  getFieldDisplayText: {
    type: Function,
    required: true
  },
  // 证书容器样式对象
  certificateStyle: {
    type: Object,
    required: true
  }
})

// 定义 emits
const emit = defineEmits([])

/**
 * 判断是否使用自定义模板
 */
const isCustomTemplate = computed(() => {
  return props.templateState.templateType === 'custom'
})

/**
 * 获取字段的 CSS 样式
 * @param {Object} field - 字段对象
 * @returns {Object} CSS 样式对象
 */
const getFieldCssStyle = (field) => {
  return props.getFieldStyle(field)
}

/**
 * 获取字段的显示文本
 * @param {Object} field - 字段对象
 * @returns {string} 显示文本
 */
const getDisplayText = (field) => {
  return props.getFieldDisplayText(field)
}
</script>

<template>
  <div class="certificate-preview">
    <!-- 预览区域标题 -->
    <div class="preview-header">
      <h3>证书预览</h3>
      <p class="subtitle">
        {{ isCustomTemplate ? '自定义模板模式' : '预设模板模式' }}
      </p>
    </div>

    <!-- 证书容器 -->
    <div class="preview-container">
      <!-- 证书主体 -->
      <div class="certificate" :style="certificateStyle">
        <!-- 自定义模板 -->
        <div
          v-if="isCustomTemplate && templateState.customTemplateImage"
          class="certificate-custom"
        >
          <img
            :src="templateState.customTemplateImage"
            alt="自定义证书模板"
            class="custom-background"
          />

          <!-- 动态渲染所有字段 -->
          <div
            v-for="field in fields"
            :key="field.id"
            class="text-element"
            :style="getFieldCssStyle(field)"
          >
            {{ getDisplayText(field) }}
          </div>
        </div>

        <!-- 预设模板 -->
        <div v-else class="certificate-preset">
          <!-- 装饰性边框 -->
          <div class="certificate-border">
            <!-- 证书编号（装饰用） -->
            <div class="certificate-number">
              NO. {{ Math.random().toString(36).substr(2, 9).toUpperCase() }}
            </div>

            <!-- 动态渲染所有字段 -->
            <div
              v-for="field in fields"
              :key="field.id"
              class="text-element preset-element"
              :style="getFieldCssStyle(field)"
            >
              <template v-if="field.id === 'title'">
                <h1>{{ getDisplayText(field) }}</h1>
              </template>
              <template v-else-if="field.id === 'recipientName'">
                <h2>{{ getDisplayText(field) }}</h2>
              </template>
              <template v-else-if="field.id === 'completionDate'">
                <p>
                  <span class="date-label">完成日期：</span>
                  <span class="date-value">{{ getDisplayText(field) }}</span>
                </p>
              </template>
              <template v-else-if="field.id === 'organization'">
                <div class="organization-seal">
                  <p class="organization-name">{{ getDisplayText(field) }}</p>
                  <div class="seal">★</div>
                </div>
              </template>
              <template v-else>
                <!-- 自定义字段或其他字段 -->
                <p>{{ getDisplayText(field) }}</p>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.certificate-preview {
  width: 100%;
  height: 100%;
  padding: 24px;
  background-color: #f8f9fa;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

.preview-header {
  margin-bottom: 20px;
  background-color: #ffffff;
  padding: 16px 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.preview-header h3 {
  font-size: 18px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0 0 4px 0;
}

.subtitle {
  font-size: 13px;
  color: #7f8c8d;
  margin: 0;
}

.preview-container {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: flex-start;
}

.certificate {
  position: relative;
  margin: 0 auto;
}

/* 自定义模板样式 */
.certificate-custom {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.custom-background {
  width: 100%;
  height: 100%;
  object-fit: contain;
  background-color: #f8f9fa;
}

.text-element {
  position: absolute;
  line-height: 1.5;
}

/* 预设模板样式 */
.certificate-preset {
  width: 100%;
  height: 100%;
}

.certificate-border {
  position: relative;
  width: 100%;
  height: 100%;
  padding: 40px;
  border: 8px solid #8b7355;
  margin: 20px;
  background: linear-gradient(135deg, #fffaf0 0%, #fff5e6 100%);
  box-sizing: border-box;
}

.certificate-number {
  position: absolute;
  top: 20px;
  right: 40px;
  font-size: 14px;
  color: #8b7355;
  opacity: 0.7;
}

.preset-element {
  position: absolute;
}

.preset-element h1 {
  font-size: inherit;
  font-weight: inherit;
  font-family: inherit;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
  margin: 0;
}

.preset-element h2 {
  font-size: inherit;
  font-weight: inherit;
  margin: 0;
  padding-bottom: 10px;
}

.preset-element p {
  font-size: inherit;
  line-height: 1.8;
  margin: 0;
}

.date-label {
  font-weight: 500;
}

.date-value {
  font-weight: 600;
}

.organization-seal {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.organization-name {
  font-size: inherit;
  font-weight: inherit;
  margin: 0;
}

.seal {
  width: 80px;
  height: 80px;
  border: 3px solid #c0392b;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
  color: #c0392b;
  opacity: 0.8;
}
</style>
