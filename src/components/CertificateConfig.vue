<script setup>
/**
 * 证书配置组件（重构版）
 * 集成模板选择、尺寸配置和字段配置
 * 使用新的字段管理系统，每个字段独立配置
 */
import { ref, watch } from 'vue'
import CertificateSizeConfig from './CertificateSizeConfig.vue'
import TemplateSelector from './TemplateSelector.vue'
import FieldConfig from './FieldConfig.vue'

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
  'add-custom-field'
])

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
</script>

<template>
  <div class="certificate-config">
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
