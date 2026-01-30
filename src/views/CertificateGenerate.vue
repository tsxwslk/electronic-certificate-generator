<script setup>
/**
 * 证书生成页面（主容器 - 重构版）
 * 整合配置组件和预览组件，协调所有功能模块
 * 使用新的字段管理系统
 */
import { ref } from 'vue'
import CertificateConfig from '../components/CertificateConfig.vue'
import CertificatePreview from '../components/CertificatePreview.vue'
import Drawer from '../components/Drawer.vue'
import { useCertificateTemplate } from '../composables/useCertificateTemplate'
import { useCertificateFields } from '../composables/useCertificateFields'

// 使用 composables 管理状态
const {
  templateState,
  certificateStyle,
  updatePosition,
  updateCertificateSize,
  getCertificateStyle,
  setCustomTemplate,
  usePresetTemplate,
  deselectElement
} = useCertificateTemplate()

const {
  fieldsState,
  allFields,
  updateFieldText,
  updateFieldPosition,
  updateFieldStyle,
  addCustomField,
  deleteCustomField,
  getFieldDisplayText,
  getFieldStyle
} = useCertificateFields()

// 抽屉显示状态
const isDrawerOpen = ref(false)

/**
 * 打开配置抽屉
 */
const openDrawer = () => {
  isDrawerOpen.value = true
}

/**
 * 关闭配置抽屉
 */
const closeDrawer = () => {
  isDrawerOpen.value = false
}

/**
 * 处理选择预设模板
 */
const handleSelectPreset = () => {
  usePresetTemplate()
  deselectElement()
}

/**
 * 处理选择自定义模板
 */
const handleSelectCustom = () => {
  // 切换到自定义模板模式（即使还没有上传图片）
  templateState.templateType = 'custom'
  deselectElement()
}

/**
 * 处理图片上传成功
 * @param {string} imageUrl - 上传的图片 URL
 */
const handleUploadTemplate = (imageUrl) => {
  setCustomTemplate(imageUrl)
  deselectElement()
}

/**
 * 处理证书尺寸更新
 * @param {number} width - 宽度（px）
 * @param {number} height - 高度（px）
 */
const handleUpdateCertificateSize = (width, height) => {
  updateCertificateSize(width, height)
}

/**
 * 处理字段文本更新
 * @param {string|number} fieldId - 字段ID
 * @param {string} text - 新文本
 */
const handleUpdateFieldText = (fieldId, text) => {
  updateFieldText(fieldId, text)
}

/**
 * 处理字段位置更新
 * @param {string|number} fieldId - 字段ID
 * @param {Object} position - 新的位置配置
 */
const handleUpdateFieldPosition = (fieldId, position) => {
  updateFieldPosition(fieldId, position)
}

/**
 * 处理字段样式更新
 * @param {string|number} fieldId - 字段ID
 * @param {Object} style - 新的样式配置
 */
const handleUpdateFieldStyle = (fieldId, style) => {
  updateFieldStyle(fieldId, style)
}

/**
 * 处理删除字段
 * @param {string|number} fieldId - 字段ID
 */
const handleDeleteField = (fieldId) => {
  deleteCustomField(fieldId)
}

/**
 * 处理添加自定义字段
 */
const handleAddCustomField = () => {
  addCustomField()
}
</script>

<template>
  <div class="certificate-generate">
    <!-- 配置抽屉 -->
    <Drawer
      v-model="isDrawerOpen"
      title="证书配置"
      width="50%"
      @close="closeDrawer"
    >
      <CertificateConfig
        :template-state="templateState"
        :fields="allFields"
        @select-preset="handleSelectPreset"
        @select-custom="handleSelectCustom"
        @upload-template="handleUploadTemplate"
        @update-certificate-size="handleUpdateCertificateSize"
        @update-field-text="handleUpdateFieldText"
        @update-field-position="handleUpdateFieldPosition"
        @update-field-style="handleUpdateFieldStyle"
        @delete-field="handleDeleteField"
        @add-custom-field="handleAddCustomField"
      />
    </Drawer>

    <!-- 浮动触发按钮 -->
    <button class="config-trigger" @click="openDrawer" title="打开配置">
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      >
        <line x1="3" y1="12" x2="21" y2="12"></line>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <line x1="3" y1="18" x2="21" y2="18"></line>
      </svg>
    </button>

    <!-- 证书预览区域（占据整个空间） -->
    <main class="preview-section">
      <CertificatePreview
        :fields="allFields"
        :template-state="templateState"
        :get-field-style="getFieldStyle"
        :get-field-display-text="getFieldDisplayText"
        :certificate-style="certificateStyle"
      />
    </main>
  </div>
</template>

<style scoped>
.certificate-generate {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

/* 浮动触发按钮 */
.config-trigger {
  position: fixed;
  top: 24px;
  right: 24px;
  width: 56px;
  height: 56px;
  background-color: #3498db;
  color: #ffffff;
  border: none;
  border-radius: 50%;
  box-shadow: 0 4px 12px rgba(52, 152, 219, 0.4);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  z-index: 100;
}

.config-trigger:hover {
  background-color: #2980b9;
  transform: scale(1.05);
  box-shadow: 0 6px 16px rgba(52, 152, 219, 0.5);
}

.config-trigger:active {
  transform: scale(0.95);
}

.config-trigger svg {
  transition: transform 0.3s ease;
}

.config-trigger:hover svg {
  transform: rotate(90deg);
}

/* 预览区域 - 占据整个空间 */
.preview-section {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  background-color: #f5f5f5;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .config-trigger {
    top: 16px;
    right: 16px;
    width: 48px;
    height: 48px;
  }

  .config-trigger svg {
    width: 20px;
    height: 20px;
  }
}
</style>
