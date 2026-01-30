<script setup>
/**
 * 证书配置组件（增强版）
 * 集成模板选择、图片上传、文字配置和位置调整功能
 */
import { ref, watch, computed } from 'vue'
import CertificateSizeConfig from './CertificateSizeConfig.vue'
import TemplateSelector from './TemplateSelector.vue'
import ImageUploader from './ImageUploader.vue'
import PositionControl from './PositionControl.vue'

// 定义 props
const props = defineProps({
  // 证书内容数据
  modelValue: {
    type: Object,
    required: true
  },
  // 模板状态
  templateState: {
    type: Object,
    required: true
  }
})

// 定义 emits
const emit = defineEmits([
  'update:modelValue',
  'update:templateState',
  'update-certificate-size',
  'select-preset',
  'select-custom',
  'upload-template',
  'update-position',
  'select-element',
  'reset-positions'
])

// 本地表单数据
const formData = ref({ ...props.modelValue })

// 显示图片上传器
const showUploader = ref(false)

// 监听表单数据变化
watch(
  formData,
  (newValue) => {
    emit('update:modelValue', newValue)
  },
  { deep: true }
)

// 监听 props 变化
watch(
  () => props.modelValue,
  (newValue) => {
    formData.value = { ...newValue }
  },
  { deep: true }
)

/**
 * 表单字段配置（中文标签）
 */
const formFields = [
  { key: 'title', label: '证书标题', placeholder: '例如：结业证书' },
  { key: 'recipientName', label: '获得者姓名', placeholder: '请输入获得者姓名' },
  { key: 'courseName', label: '课程名称', placeholder: '请输入课程名称' },
  { key: 'completionDate', label: '完成日期', type: 'date' },
  { key: 'instructorName', label: '讲师姓名', placeholder: '请输入讲师姓名' },
  { key: 'organization', label: '颁发机构', placeholder: '请输入颁发机构名称' }
]

/**
 * 文字元素配置（用于位置调整）
 * 映射字段键名到中文名称
 */
const elementLabels = {
  title: '证书标题',
  recipientName: '获得者姓名',
  courseName: '课程名称',
  completionDate: '完成日期',
  instructorName: '讲师姓名',
  organization: '颁发机构'
}

/**
 * 选择预设模板
 */
const handleSelectPreset = () => {
  emit('select-preset')
  showUploader.value = false
}

/**
 * 选择自定义模板（显示上传器）
 */
const handleSelectCustom = () => {
  emit('select-custom')
  showUploader.value = true
}

/**
 * 处理图片上传成功
 */
const handleUploadSuccess = (imageUrl) => {
  emit('upload-template', imageUrl)
  showUploader.value = false
}

/**
 * 更新位置配置
 */
const handleUpdatePosition = (position) => {
  emit('update-position', props.templateState.selectedElement, position)
}

/**
 * 选择元素进行编辑
 */
const handleSelectElement = (elementKey) => {
  emit('select-element', elementKey)
}

/**
 * 重置所有位置
 */
const handleResetPositions = () => {
  emit('reset-positions')
}

/**
 * 计算属性 - 当前选中的元素位置
 */
const currentPosition = computed(() => {
  if (!props.templateState.selectedElement) return null
  return props.templateState.positions[props.templateState.selectedElement]
})
</script>

<template>
  <div class="certificate-config">
    <!-- 证书尺寸配置（第一项） -->
    <CertificateSizeConfig
      :certificate-size="templateState.certificateSize"
      @update:certificate-size="(width, height) => emit('update-certificate-size', width, height)"
    />

    <!-- 模板选择器 -->
    <TemplateSelector
      :template-type="templateState.templateType"
      :custom-template-image="templateState.customTemplateImage"
      @select-preset="handleSelectPreset"
      @select-custom="handleSelectCustom"
    />

    <!-- 图片上传器（仅在选择自定义模板时显示） -->
    <ImageUploader
      v-if="showUploader"
      @upload-success="handleUploadSuccess"
    />

    <!-- 配置面板标题 -->
    <div class="config-header">
      <h3>证书内容</h3>
      <p class="subtitle">填写证书信息</p>
    </div>

    <!-- 配置表单 -->
    <form class="config-form" @submit.prevent>
      <div
        v-for="field in formFields"
        :key="field.key"
        class="form-group"
      >
        <label :for="field.key" class="form-label">
          {{ field.label }}
        </label>
        <input
          :id="field.key"
          v-model="formData[field.key]"
          :type="field.type || 'text'"
          :placeholder="field.placeholder"
          class="form-input"
        />
      </div>
    </form>

    <!-- 位置配置区域 -->
    <div class="position-section">
      <div class="section-header">
        <h4>文字位置调整</h4>
        <button
          class="reset-button"
          @click="handleResetPositions"
          title="重置所有位置到默认值"
        >
          重置
        </button>
      </div>

      <!-- 元素选择器 -->
      <div class="element-selector">
        <div class="selector-label">选择要调整的元素:</div>
        <div class="element-buttons">
          <button
            v-for="(label, key) in elementLabels"
            :key="key"
            class="element-button"
            :class="{ active: templateState.selectedElement === key }"
            @click="handleSelectElement(key)"
          >
            {{ label }}
          </button>
        </div>
      </div>

      <!-- 位置调整控件 -->
      <PositionControl
        :selected-element="templateState.selectedElement"
        :position="currentPosition"
        @update:position="handleUpdatePosition"
      />
    </div>
  </div>
</template>

<style scoped>
.certificate-config {
  width: 100%;
  height: 100%;
  padding: 16px;
  background-color: #ffffff;
}

.config-header {
  margin-top: 16px;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 2px solid #ecf0f1;
}

.config-header h3 {
  font-size: 18px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0 0 8px 0;
}

.subtitle {
  font-size: 13px;
  color: #7f8c8d;
  margin: 0;
}

.config-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 24px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-label {
  font-size: 13px;
  font-weight: 500;
  color: #34495e;
}

.form-input {
  width: 100%;
  padding: 8px 10px;
  font-size: 13px;
  border: 1px solid #bdc3c7;
  border-radius: 4px;
  transition: all 0.3s ease;
  outline: none;
}

.form-input:focus {
  border-color: #3498db;
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
}

.form-input::placeholder {
  color: #95a5a6;
}

.position-section {
  margin-top: 24px;
  padding-top: 24px;
  border-top: 2px solid #ecf0f1;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.section-header h4 {
  font-size: 16px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0;
}

.reset-button {
  padding: 6px 12px;
  font-size: 12px;
  color: #e74c3c;
  background-color: transparent;
  border: 1px solid #e74c3c;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.reset-button:hover {
  background-color: #e74c3c;
  color: #ffffff;
}

.element-selector {
  margin-bottom: 16px;
}

.selector-label {
  font-size: 13px;
  font-weight: 500;
  color: #34495e;
  margin-bottom: 10px;
}

.element-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.element-button {
  padding: 8px 12px;
  font-size: 12px;
  color: #7f8c8d;
  background-color: #ecf0f1;
  border: 1px solid transparent;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.element-button:hover {
  background-color: #d0d3d4;
  color: #2c3e50;
}

.element-button.active {
  background-color: #3498db;
  color: #ffffff;
  border-color: #2980b9;
}
</style>
