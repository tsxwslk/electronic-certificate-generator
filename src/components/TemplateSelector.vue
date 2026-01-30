<script setup>
/**
 * 模板选择器组件
 * 用于在预设模板和自定义模板之间切换，并集成图片上传功能
 */
import { ref, computed } from 'vue'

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
const emit = defineEmits(['select-preset', 'select-custom', 'upload-template'])

/**
 * 文件输入引用
 */
const fileInput = ref(null)

/**
 * 上传状态
 */
const uploadState = ref({
  uploading: false,
  error: null
})

/**
 * 计算属性 - 当前是否为自定义模板
 */
const isCustom = computed(() => props.templateType === 'custom')

/**
 * 获取当前选中模板的预览图
 */
const currentPreviewImage = computed(() => {
  if (isCustom.value && props.customTemplateImage) {
    return props.customTemplateImage
  }
  // 预设模板或未上传图片时使用占位图
  return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQyNCIgZmlsbD0iI2ZmZmFmMCIvPjxyZWN0IHg9IjEwIiB5PSIxMCIgd2lkdGg9IjI4MCIgaGVpZ2h0PSI0MDQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzhiNzM1NSIgc3Ryb2tlLXdpZHRoPSI4Ii8+PHRleHQgeD0iMTUwIiB5PSI2MCIgZm9udC1zaXplPSIzMiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzhiNzM1NSIgZm9udC13ZWlnaHQ9ImJvbGQiPuaXoDwvdGV4dD48L3N2Zz4='
})

/**
 * 选择预设模板
 */
const selectPreset = () => {
  emit('select-preset')
}

/**
 * 触发自定义模板选择
 */
const selectCustom = () => {
  emit('select-custom')
}

/**
 * 触发文件选择对话框
 */
const triggerFileSelect = () => {
  fileInput.value?.click()
}

/**
 * 处理文件选择
 * @param {Event} event - 文件输入事件
 */
const handleFileSelect = async (event) => {
  const file = event.target.files?.[0]
  if (!file) return

  // 验证文件类型
  if (!file.type.startsWith('image/')) {
    uploadState.value.error = '请选择图片文件'
    setTimeout(() => { uploadState.value.error = null }, 3000)
    return
  }

  // 验证文件大小（限制为 5MB）
  const maxSize = 5 * 1024 * 1024
  if (file.size > maxSize) {
    uploadState.value.error = '图片大小不能超过 5MB'
    setTimeout(() => { uploadState.value.error = null }, 3000)
    return
  }

  uploadState.value.uploading = true
  uploadState.value.error = null

  try {
    // 读取文件并转换为 Data URL
    const reader = new FileReader()

    reader.onload = (e) => {
      const imageUrl = e.target?.result
      if (imageUrl) {
        emit('upload-template', imageUrl)
        uploadState.value.uploading = false
      }
    }

    reader.onerror = () => {
      uploadState.value.error = '图片读取失败'
      uploadState.value.uploading = false
      setTimeout(() => { uploadState.value.error = null }, 3000)
    }

    reader.readAsDataURL(file)
  } catch (error) {
    uploadState.value.error = '图片处理失败'
    uploadState.value.uploading = false
    setTimeout(() => { uploadState.value.error = null }, 3000)
  }

  // 清空输入，允许重复选择同一文件
  event.target.value = ''
}

/**
 * 清除错误信息
 */
const clearError = () => {
  uploadState.value.error = null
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
        @click="selectCustom"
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

    <!-- 当前模板缩略图预览和上传按钮 -->
    <div class="template-preview-row">
      <div class="thumbnail-label">当前模板:</div>
      <div class="thumbnail-image">
        <img :src="currentPreviewImage" alt="模板预览" />
      </div>

      <!-- 自定义模板上传按钮 -->
      <button
        v-if="isCustom"
        class="upload-button-inline"
        @click="triggerFileSelect"
        :disabled="uploadState.uploading"
        title="选择图片"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="17 8 12 3 7 8"></polyline>
          <line x1="12" y1="3" x2="12" y2="15"></line>
        </svg>
        <span>{{ uploadState.uploading ? '上传中...' : '选择图片' }}</span>
      </button>

      <!-- 隐藏的文件输入 -->
      <input
        ref="fileInput"
        type="file"
        accept="image/*"
        @change="handleFileSelect"
        style="display: none"
      />
    </div>

    <!-- 错误提示 -->
    <div v-if="uploadState.error" class="error-message-inline">
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      >
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="12"></line>
        <line x1="12" y1="16" x2="12.01" y2="16"></line>
      </svg>
      <span>{{ uploadState.error }}</span>
      <button class="close-button-inline" @click="clearError">×</button>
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

.template-preview-row {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #e0e0e0;
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.thumbnail-label {
  font-size: 12px;
  color: #7f8c8d;
  white-space: nowrap;
}

.thumbnail-image {
  width: 80px;
  height: 56px;
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid #e0e0e0;
  flex-shrink: 0;
}

.thumbnail-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  background-color: #f8f9fa;
}

.upload-button-inline {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background-color: #3498db;
  color: #ffffff;
  border: none;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
}

.upload-button-inline:hover:not(:disabled) {
  background-color: #2980b9;
}

.upload-button-inline:disabled {
  background-color: #95a5a6;
  cursor: not-allowed;
}

.error-message-inline {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background-color: #fadbd8;
  border-left: 3px solid #e74c3c;
  border-radius: 4px;
  color: #c0392b;
  font-size: 12px;
  position: relative;
  margin-top: 8px;
}

.close-button-inline {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #c0392b;
  font-size: 18px;
  cursor: pointer;
  padding: 0 2px;
  line-height: 1;
}

.close-button-inline:hover {
  color: #a93226;
}
</style>
