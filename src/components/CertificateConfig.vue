<script setup>
/**
 * 证书配置组件（重构版）
 * 集成模板选择、尺寸配置和字段配置
 * 使用新的字段管理系统，每个字段独立配置
 */
import { ref } from 'vue'
import CertificateSizeConfig from './CertificateSizeConfig.vue'
import TemplateSelector from './TemplateSelector.vue'
import FieldConfig from './FieldConfig.vue'
import { exportConfig, importConfig, applyImportedConfig } from '../composables/useConfigImportExport'

// 定义 props
const props = defineProps({
  // 模板状态
  templateState: {
    type: Object,
    required: true
  },
  // 证书字段数据
  fields: {
    type: Array,
    required: true
  }
})

// 定义 emits
const emit = defineEmits([
  'update:templateState',
  'update-certificate-size',
  'select-preset',
  'select-custom',
  'upload-template',
  'update-field-text',
  'update-field-position',
  'update-field-style',
  'delete-field',
  'add-custom-field',
  'import-config'
])

// 隐藏的文件输入框引用
const fileInput = ref(null)

/**
 * 选择预设模板
 */
const handleSelectPreset = () => {
  emit('select-preset')
}

/**
 * 选择自定义模板
 */
const handleSelectCustom = () => {
  emit('select-custom')
}

/**
 * 处理图片上传成功
 */
const handleUploadTemplate = (imageUrl) => {
  emit('upload-template', imageUrl)
}

/**
 * 处理证书尺寸更新
 */
const handleUpdateCertificateSize = (width, height) => {
  emit('update-certificate-size', width, height)
}

/**
 * 更新字段文本
 */
const handleUpdateFieldText = (fieldId, text) => {
  emit('update-field-text', fieldId, text)
}

/**
 * 更新字段位置
 */
const handleUpdateFieldPosition = (fieldId, position) => {
  emit('update-field-position', fieldId, position)
}

/**
 * 更新字段样式
 */
const handleUpdateFieldStyle = (fieldId, style) => {
  emit('update-field-style', fieldId, style)
}

/**
 * 删除字段
 */
const handleDeleteField = (fieldId) => {
  emit('delete-field', fieldId)
}

/**
 * 添加自定义字段
 */
const handleAddCustomField = () => {
  emit('add-custom-field')
}

/**
 * 导出配置
 */
const handleExportConfig = () => {
  const result = exportConfig(null, props.templateState, props.fields)
  if (result.success) {
    alert('配置导出成功！')
  } else {
    alert('配置导出失败：' + result.message)
  }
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

  try {
    // 导入配置
    const result = await importConfig(file)

    if (result.success) {
      // 触发配置应用事件
      emit('import-config', result.data)
      alert('配置导入成功！')
    } else {
      alert('配置导入失败：' + result.message)
    }
  } catch (error) {
    alert('配置导入失败：' + error.message)
  }

  // 清空输入，允许重复选择同一文件
  event.target.value = ''
}
</script>

<template>
  <div class="certificate-config">
    <!-- 隐藏的文件输入框（用于导入配置） -->
    <input
      ref="fileInput"
      type="file"
      accept="application/json,.json"
      @change="handleFileSelect"
      style="display: none"
    />

    <!-- 配置操作按钮栏 -->
    <div class="config-actions">
      <button
        class="action-button export-button"
        @click="handleExportConfig"
        title="导出配置为 JSON 文件"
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
          <polyline points="7 10 12 15 17 10"></polyline>
          <line x1="12" y1="15" x2="12" y2="3"></line>
        </svg>
        <span>导出配置</span>
      </button>

      <button
        class="action-button import-button"
        @click="triggerFileSelect"
        title="从 JSON 文件导入配置"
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
          <polyline points="17 8 12 4 7 8"></polyline>
          <line x1="12" y1="4" x2="12" y2="16"></line>
        </svg>
        <span>导入配置</span>
      </button>
    </div>

    <!-- 证书尺寸配置 -->
    <CertificateSizeConfig
      :certificate-size="templateState.certificateSize"
      @update:certificate-size="handleUpdateCertificateSize"
    />

    <!-- 模板选择器 -->
    <TemplateSelector
      :template-type="templateState.templateType"
      :custom-template-image="templateState.customTemplateImage"
      @select-preset="handleSelectPreset"
      @select-custom="handleSelectCustom"
      @upload-template="handleUploadTemplate"
    />

    <!-- 证书内容配置 -->
    <div class="content-section">
      <!-- 标题栏 -->
      <div class="section-header">
        <h3>证书内容</h3>
        <button
          class="add-button"
          @click="handleAddCustomField"
          title="添加自定义内容"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          <span>添加内容</span>
        </button>
      </div>

      <!-- 字段配置列表 -->
      <div class="fields-list">
        <FieldConfig
          v-for="field in fields"
          :key="field.id"
          :field="field"
          @update:text="(text) => handleUpdateFieldText(field.id, text)"
          @update:position="(position) => handleUpdateFieldPosition(field.id, position)"
          @update:style="(style) => handleUpdateFieldStyle(field.id, style)"
          @delete="() => handleDeleteField(field.id)"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.certificate-config {
  width: 100%;
  height: 100%;
  padding: 16px;
  background-color: #ffffff;
  overflow-y: auto;
}

.config-actions {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 2px solid #ecf0f1;
}

.action-button {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  font-size: 12px;
  font-weight: 500;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.export-button {
  background-color: #9b59b6;
  color: #ffffff;
}

.export-button:hover {
  background-color: #8e44ad;
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(155, 89, 182, 0.3);
}

.import-button {
  background-color: #3498db;
  color: #ffffff;
}

.import-button:hover {
  background-color: #2980b9;
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(52, 152, 219, 0.3);
}

.action-button:active {
  transform: translateY(0);
}

.content-section {
  margin-top: 16px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 2px solid #ecf0f1;
}

.section-header h3 {
  font-size: 18px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0;
}

.add-button {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  background-color: #27ae60;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.add-button:hover {
  background-color: #229954;
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(39, 174, 96, 0.3);
}

.add-button:active {
  transform: translateY(0);
}

.fields-list {
  display: flex;
  flex-direction: column;
}
</style>
