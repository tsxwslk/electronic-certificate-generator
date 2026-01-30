<script setup>
/**
 * 图片上传组件
 * 用于上传自定义证书模板图片
 */
import { ref } from 'vue'

// 定义 emits
const emit = defineEmits(['upload-success'])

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
    return
  }

  // 验证文件大小（限制为 5MB）
  const maxSize = 5 * 1024 * 1024
  if (file.size > maxSize) {
    uploadState.value.error = '图片大小不能超过 5MB'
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
        emit('upload-success', imageUrl)
        uploadState.value.uploading = false
      }
    }

    reader.onerror = () => {
      uploadState.value.error = '图片读取失败'
      uploadState.value.uploading = false
    }

    reader.readAsDataURL(file)
  } catch (error) {
    uploadState.value.error = '图片处理失败'
    uploadState.value.uploading = false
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
  <div class="image-uploader">
    <!-- 隐藏的文件输入 -->
    <input
      ref="fileInput"
      type="file"
      accept="image/*"
      @change="handleFileSelect"
      style="display: none"
    />

    <!-- 上传按钮 -->
    <button
      class="upload-button"
      @click="triggerFileSelect"
      :disabled="uploadState.uploading"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        class="upload-icon"
      >
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
        <polyline points="17 8 12 3 7 8"></polyline>
        <line x1="12" y1="3" x2="12" y2="15"></line>
      </svg>
      <span>{{ uploadState.uploading ? '上传中...' : '选择图片' }}</span>
    </button>

    <!-- 错误提示 -->
    <div v-if="uploadState.error" class="error-message">
      <svg
        width="16"
        height="16"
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
      <button class="close-button" @click="clearError">×</button>
    </div>

    <!-- 上传提示 -->
    <div class="upload-tips">
      <p class="tip-item">• 支持 JPG、PNG 等图片格式</p>
      <p class="tip-item">• 建议尺寸: 1200 × 850 像素（A4 比例）</p>
      <p class="tip-item">• 文件大小不超过 5MB</p>
    </div>
  </div>
</template>

<style scoped>
.image-uploader {
  width: 100%;
  padding: 16px;
  background-color: #f8f9fa;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.upload-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 14px 20px;
  background-color: #3498db;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.upload-button:hover:not(:disabled) {
  background-color: #2980b9;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(52, 152, 219, 0.3);
}

.upload-button:active:not(:disabled) {
  transform: translateY(0);
}

.upload-button:disabled {
  background-color: #95a5a6;
  cursor: not-allowed;
}

.upload-icon {
  flex-shrink: 0;
}

.error-message {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background-color: #fadbd8;
  border-left: 4px solid #e74c3c;
  border-radius: 4px;
  color: #c0392b;
  font-size: 13px;
  position: relative;
}

.close-button {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #c0392b;
  font-size: 20px;
  cursor: pointer;
  padding: 0 4px;
  line-height: 1;
}

.close-button:hover {
  color: #a93226;
}

.upload-tips {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.tip-item {
  font-size: 12px;
  color: #7f8c8d;
  margin: 0;
  line-height: 1.6;
}
</style>
