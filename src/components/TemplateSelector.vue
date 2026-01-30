<script setup>
/**
 * 模板选择器组件
 * 用于在预设模板和自定义模板之间切换
 */
import { computed } from 'vue'

// 定义 props
const props = defineProps({
  // 当前模板类型: 'preset' | 'custom'
  templateType: {
    type: String,
    required: true,
    validator: (value) => ['preset', 'custom'].includes(value)
  },
  // 自定义模板图片 URL
  customTemplateImage: {
    type: String,
    default: ''
  }
})

// 定义 emits
const emit = defineEmits(['select-preset', 'select-custom'])

/**
 * 计算属性 - 当前是否为自定义模板
 */
const isCustom = computed(() => props.templateType === 'custom')

/**
 * 选择预设模板
 */
const selectPreset = () => {
  emit('select-preset')
}

/**
 * 触发自定义模板上传
 * 这里只触发事件，具体的上传逻辑由父组件处理
 */
const triggerCustomUpload = () => {
  emit('select-custom')
}
</script>

<template>
  <div class="template-selector">
    <!-- 选择器标题 -->
    <div class="selector-header">
      <h4>证书模板</h4>
    </div>

    <!-- 模板选项 -->
    <div class="template-options">
      <!-- 预设模板选项 -->
      <div
        class="template-option"
        :class="{ active: !isCustom }"
        @click="selectPreset"
      >
        <div class="option-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="3" y1="9" x2="21" y2="9"></line>
            <line x1="9" y1="21" x2="9" y2="9"></line>
          </svg>
        </div>
        <div class="option-content">
          <div class="option-title">预设模板</div>
          <div class="option-description">使用系统默认证书样式</div>
        </div>
        <div class="option-indicator" v-if="!isCustom">✓</div>
      </div>

      <!-- 自定义模板选项 -->
      <div
        class="template-option"
        :class="{ active: isCustom }"
        @click="triggerCustomUpload"
      >
        <div class="option-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="17 8 12 3 7 8"></polyline>
            <line x1="12" y1="3" x2="12" y2="15"></line>
          </svg>
        </div>
        <div class="option-content">
          <div class="option-title">自定义模板</div>
          <div class="option-description">
            {{ customTemplateImage ? '已上传自定义图片' : '上传自己的证书背景' }}
          </div>
        </div>
        <div class="option-indicator" v-if="isCustom">✓</div>
      </div>
    </div>

    <!-- 自定义模板预览 -->
    <div v-if="isCustom && customTemplateImage" class="custom-preview">
      <div class="preview-label">当前模板:</div>
      <div class="preview-image">
        <img :src="customTemplateImage" alt="自定义模板" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.template-selector {
  width: 100%;
  padding: 16px;
  background-color: #f8f9fa;
  border-radius: 8px;
  margin-bottom: 16px;
}

.selector-header {
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #e0e0e0;
}

.selector-header h4 {
  font-size: 16px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0;
}

.template-options {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.template-option {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
}

.template-option:hover {
  border-color: #bdc3c7;
  background-color: #f8f9fa;
}

.template-option.active {
  border-color: #3498db;
  background-color: #ebf5fb;
}

.option-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background-color: #ecf0f1;
  border-radius: 8px;
  color: #7f8c8d;
  flex-shrink: 0;
}

.template-option.active .option-icon {
  background-color: #3498db;
  color: #ffffff;
}

.option-content {
  flex: 1;
}

.option-title {
  font-size: 14px;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 4px;
}

.option-description {
  font-size: 12px;
  color: #7f8c8d;
}

.option-indicator {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 20px;
  height: 20px;
  background-color: #3498db;
  color: #ffffff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
}

.custom-preview {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #e0e0e0;
}

.preview-label {
  font-size: 12px;
  color: #7f8c8d;
  margin-bottom: 8px;
}

.preview-image {
  width: 100%;
  aspect-ratio: 1.414;
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid #e0e0e0;
}

.preview-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
