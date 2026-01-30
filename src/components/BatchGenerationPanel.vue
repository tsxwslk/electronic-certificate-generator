<script setup>
/**
 * 批量生成面板组件
 * 用于批量生成证书
 *
 * 功能：
 * - 上传数据文件（Excel、CSV、JSON）
 * - 预览上传的数据
 * - 查看可用的变量列表
 * - 批量导出证书
 */
import { ref } from 'vue'
import { useBatchGeneration } from '../composables/useBatchGeneration'

// 定义 props
const props = defineProps({
  // 证书字段数据
  fields: {
    type: Array,
    required: true
  }
})

// 定义 emits
const emit = defineEmits([
  'batch-export', // 批量导出事件
  'update-field-text' // 更新字段文本事件
])

// 使用批量生成 composable
const {
  uploadedData,
  isProcessing,
  progress,
  dataCount,
  hasData,
  availableVariables,
  parseUploadedFile,
  batchExport,
  clearData
} = useBatchGeneration()

// 文件输入框引用
const fileInput = ref(null)

// 选中的导出格式
const exportFormat = ref('png')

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

  const result = await parseUploadedFile(file)

  if (result.success) {
    alert(result.message)
  } else {
    alert(result.message)
    // 清空输入，允许重复选择同一文件
    event.target.value = ''
  }
}

/**
 * 开始批量导出
 */
const handleBatchExport = () => {
  if (!hasData.value) {
    alert('请先上传数据文件')
    return
  }

  emit('batch-export', exportFormat.value)
}

/**
 * 清空数据
 */
const handleClearData = () => {
  clearData()
  alert('数据已清空')
}

/**
 * 获取字段的变量提示
 * @param {Object} field - 字段对象
 * @returns {string} 提示文本
 */
const getFieldVariableHint = (field) => {
  if (!field.text || !field.text.includes('${')) {
    return ''
  }

  // 提取所有变量名
  const variables = field.text.match(/\$\{(\w+)\}/g)
  if (!variables) return ''

  const variableNames = variables.map(v => v.replace(/\$\{|\}/g, ''))
  return `包含变量: ${variableNames.join(', ')}`
}

// 暴露方法给父组件
defineExpose({
  batchExport
})
</script>

<template>
  <div class="batch-generation-panel">
    <!-- 面板标题 -->
    <div class="panel-header">
      <h3>批量生成</h3>
      <button
        v-if="hasData"
        class="clear-button"
        @click="handleClearData"
        title="清空数据"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <polyline points="3 6 5 6 21 6"></polyline>
          <path
            d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
          ></path>
        </svg>
        <span>清空</span>
      </button>
    </div>

    <!-- 上传文件区域 -->
    <div class="upload-section">
      <input
        ref="fileInput"
        type="file"
        accept=".xlsx,.xls,.csv,.json"
        @change="handleFileSelect"
        style="display: none"
      />
      <button
        class="upload-button"
        @click="triggerFileSelect"
        :disabled="isProcessing"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="17 8 12 4 7 8"></polyline>
          <line x1="12" y1="4" x2="12" y2="16"></line>
        </svg>
        <span>上传数据文件</span>
      </button>
      <p class="upload-hint">支持格式：Excel (.xlsx, .xls)、CSV、JSON</p>
    </div>

    <!-- 数据统计 -->
    <div v-if="hasData" class="data-stats">
      <div class="stat-item">
        <span class="stat-label">数据条数:</span>
        <span class="stat-value">{{ dataCount }}</span>
      </div>
    </div>

    <!-- 可用变量列表 -->
    <div v-if="hasData && availableVariables.length > 0" class="variables-section">
      <h4 class="section-title">可用变量</h4>
      <div class="variables-list">
        <span
          v-for="variable in availableVariables"
          :key="variable"
          class="variable-tag"
        >
          {{ `\${${variable}}` }}
        </span>
      </div>
      <p class="usage-hint">
        在证书内容中使用
        <code class="code-tag">${`\${变量名}`}</code>
        格式引用变量
      </p>
    </div>

    <!-- 数据预览 -->
    <div v-if="hasData" class="data-preview-section">
      <h4 class="section-title">数据预览（前 5 条）</h4>
      <div class="data-preview-table">
        <table>
          <thead>
            <tr>
              <th v-for="header in availableVariables" :key="header">
                {{ header }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, index) in uploadedData.slice(0, 5)" :key="index">
              <td v-for="header in availableVariables" :key="header">
                {{ row[header] || '-' }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-if="dataCount > 5" class="preview-hint">
        还有 {{ dataCount - 5 }} 条数据未显示...
      </p>
    </div>

    <!-- 字段变量提示 -->
    <div v-if="hasData" class="fields-hint-section">
      <h4 class="section-title">字段变量使用情况</h4>
      <div class="fields-hint-list">
        <div
          v-for="field in fields"
          :key="field.id"
          class="field-hint-item"
        >
          <span class="field-label">{{ field.label }}:</span>
          <span v-if="getFieldVariableHint(field)" class="field-variable-hint">
            {{ getFieldVariableHint(field) }}
          </span>
          <span v-else class="field-no-variable">未使用变量</span>
        </div>
      </div>
    </div>

    <!-- 导出格式选择 -->
    <div v-if="hasData" class="format-section">
      <h4 class="section-title">导出格式</h4>
      <div class="format-options">
        <label class="format-option">
          <input
            type="radio"
            value="png"
            v-model="exportFormat"
          />
          <span>PNG（推荐）</span>
        </label>
        <label class="format-option">
          <input
            type="radio"
            value="jpeg"
            v-model="exportFormat"
          />
          <span>JPEG</span>
        </label>
      </div>
    </div>

    <!-- 批量导出按钮 -->
    <div v-if="hasData" class="export-section">
      <button
        class="batch-export-button"
        @click="handleBatchExport"
        :disabled="isProcessing"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="7 10 12 15 17 10"></polyline>
          <line x1="12" y1="15" x2="12" y2="3"></line>
        </svg>
        <span v-if="!isProcessing">批量导出 ({{ dataCount }}张)</span>
        <span v-else>生成中... ({{ progress.current }}/{{ progress.total }})</span>
      </button>
      <p v-if="isProcessing" class="progress-message">
        {{ progress.message }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.batch-generation-panel {
  width: 100%;
  padding: 16px;
  background-color: #ffffff;
  border-radius: 8px;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 2px solid #ecf0f1;
}

.panel-header h3 {
  font-size: 18px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0;
}

.clear-button {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 10px;
  font-size: 12px;
  color: #e74c3c;
  background-color: #fadbd8;
  border: 1px solid #f5b7b1;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.clear-button:hover {
  background-color: #f5b7b1;
  color: #c0392b;
}

.upload-section {
  margin-bottom: 16px;
}

.upload-button {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 16px;
  font-size: 14px;
  font-weight: 500;
  color: #ffffff;
  background-color: #3498db;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.upload-button:hover:not(:disabled) {
  background-color: #2980b9;
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(52, 152, 219, 0.3);
}

.upload-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.upload-hint {
  margin-top: 8px;
  font-size: 12px;
  color: #7f8c8d;
  text-align: center;
}

.data-stats {
  display: flex;
  gap: 16px;
  padding: 12px;
  background-color: #f8f9fa;
  border-radius: 6px;
  margin-bottom: 16px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}

.stat-label {
  color: #7f8c8d;
  font-weight: 500;
}

.stat-value {
  color: #27ae60;
  font-weight: 600;
  font-size: 16px;
}

.variables-section {
  margin-bottom: 16px;
  padding: 12px;
  background-color: #f8f9fa;
  border-radius: 6px;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0 0 10px 0;
}

.variables-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}

.variable-tag {
  display: inline-block;
  padding: 4px 8px;
  font-size: 12px;
  font-family: 'Courier New', monospace;
  color: #8e44ad;
  background-color: #f4ecf7;
  border: 1px solid #d7b3e5;
  border-radius: 4px;
}

.usage-hint {
  margin: 0;
  font-size: 12px;
  color: #7f8c8d;
}

.code-tag {
  padding: 2px 4px;
  font-family: 'Courier New', monospace;
  color: #c0392b;
  background-color: #fadbd8;
  border-radius: 3px;
}

.data-preview-section {
  margin-bottom: 16px;
}

.data-preview-table {
  overflow-x: auto;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
}

.data-preview-table table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
}

.data-preview-table th,
.data-preview-table td {
  padding: 8px 12px;
  text-align: left;
  border-bottom: 1px solid #e0e0e0;
}

.data-preview-table th {
  background-color: #f8f9fa;
  font-weight: 600;
  color: #2c3e50;
  white-space: nowrap;
}

.data-preview-table tbody tr:hover {
  background-color: #f8f9fa;
}

.preview-hint {
  margin-top: 8px;
  font-size: 12px;
  color: #7f8c8d;
  text-align: center;
}

.fields-hint-section {
  margin-bottom: 16px;
  padding: 12px;
  background-color: #fff9e6;
  border-radius: 6px;
  border: 1px solid #ffeaa7;
}

.fields-hint-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field-hint-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
}

.field-label {
  min-width: 80px;
  font-weight: 600;
  color: #2c3e50;
}

.field-variable-hint {
  color: #27ae60;
  font-weight: 500;
}

.field-no-variable {
  color: #95a5a6;
}

.format-section {
  margin-bottom: 16px;
}

.format-options {
  display: flex;
  gap: 16px;
}

.format-option {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #34495e;
  cursor: pointer;
}

.format-option input[type="radio"] {
  cursor: pointer;
}

.export-section {
  margin-top: 20px;
}

.batch-export-button {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 16px;
  font-size: 15px;
  font-weight: 600;
  color: #ffffff;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.batch-export-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(102, 126, 234, 0.4);
}

.batch-export-button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: none;
}

.progress-message {
  margin-top: 10px;
  font-size: 13px;
  color: #667eea;
  text-align: center;
  font-weight: 500;
}
</style>
