<script setup>
/**
 * 证书生成页面（主容器 - 左右分栏版）
 * 左侧：可折叠的配置面板
 * 右侧：实时预览区域
 */
import { ref } from 'vue'
import CertificateConfig from '../components/CertificateConfig.vue'
import CertificatePreview from '../components/CertificatePreview.vue'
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

/**
 * 配置面板是否折叠
 * true: 折叠状态（只显示图标栏）
 * false: 展开状态（显示完整配置）
 */
const isSidebarCollapsed = ref(false)

/**
 * 切换侧边栏折叠状态
 */
const toggleSidebar = () => {
  isSidebarCollapsed.value = !isSidebarCollapsed.value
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
    <!-- 左侧配置面板（可折叠） -->
    <aside
      class="config-sidebar"
      :class="{ collapsed: isSidebarCollapsed }"
    >
      <!-- 配置面板头部 -->
      <div class="sidebar-header">
        <h2 v-if="!isSidebarCollapsed" class="sidebar-title">证书配置</h2>
        <button
          class="toggle-button"
          @click="toggleSidebar"
          :title="isSidebarCollapsed ? '展开配置' : '折叠配置'"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            :class="{ 'rotate-180': isSidebarCollapsed }"
          >
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>

      <!-- 配置内容区域 -->
      <div v-if="!isSidebarCollapsed" class="sidebar-content">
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
      </div>

      <!-- 折叠状态下的快速操作 -->
      <div v-else class="sidebar-quick-actions">
        <button
          class="quick-action-button"
          @click="handleAddCustomField"
          title="添加内容"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </button>
      </div>
    </aside>

    <!-- 右侧预览区域 -->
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
/* 容器布局 */
.certificate-generate {
  display: flex;
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

/* 左侧配置面板 */
.config-sidebar {
  width: 400px;
  min-width: 400px;
  height: 100%;
  background-color: #ffffff;
  border-right: 1px solid #e0e0e0;
  display: flex;
  flex-direction: column;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  z-index: 10;
}

/* 折叠状态 */
.config-sidebar.collapsed {
  width: 60px;
  min-width: 60px;
}

/* 配置面板头部 */
.sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 2px solid #ecf0f1;
  background-color: #f8f9fa;
}

.sidebar-title {
  font-size: 18px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0;
  white-space: nowrap;
}

/* 折叠/展开按钮 */
.toggle-button {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #ffffff;
  border: 1px solid #bdc3c7;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.toggle-button:hover {
  background-color: #3498db;
  border-color: #3498db;
  color: #ffffff;
  transform: scale(1.05);
}

.toggle-button svg {
  transition: transform 0.3s ease;
}

.toggle-button svg.rotate-180 {
  transform: rotate(180deg);
}

/* 配置内容区域 */
.sidebar-content {
  flex: 1;
  overflow-y: auto;
  padding: 0;
}

/* 自定义滚动条样式 */
.sidebar-content::-webkit-scrollbar {
  width: 6px;
}

.sidebar-content::-webkit-scrollbar-track {
  background: #f1f1f1;
}

.sidebar-content::-webkit-scrollbar-thumb {
  background: #bdc3c7;
  border-radius: 3px;
}

.sidebar-content::-webkit-scrollbar-thumb:hover {
  background: #95a5a6;
}

/* 折叠状态下的快速操作 */
.sidebar-quick-actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 20px 0;
}

.quick-action-button {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #27ae60;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.quick-action-button:hover {
  background-color: #229954;
  transform: scale(1.1);
  box-shadow: 0 4px 8px rgba(39, 174, 96, 0.3);
}

/* 右侧预览区域 */
.preview-section {
  flex: 1;
  height: 100%;
  overflow-y: auto;
  background-color: #f5f5f5;
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .config-sidebar {
    width: 350px;
    min-width: 350px;
  }

  .config-sidebar.collapsed {
    width: 60px;
    min-width: 60px;
  }
}

@media (max-width: 768px) {
  .certificate-generate {
    flex-direction: column;
  }

  .config-sidebar {
    width: 100%;
    min-width: 100%;
    max-height: 50vh;
    border-right: none;
    border-bottom: 1px solid #e0e0e0;
  }

  .config-sidebar.collapsed {
    max-height: 60px;
    min-height: 60px;
  }

  .preview-section {
    flex: 1;
    min-height: 50vh;
  }
}
</style>
