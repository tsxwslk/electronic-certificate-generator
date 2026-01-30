<script setup>
/**
 * 证书预览组件（增强版）
 * 支持预设模板和自定义模板，以及动态文字定位
 */
import { computed } from 'vue'

// 定义 props
const props = defineProps({
  // 证书内容数据
  certificateData: {
    type: Object,
    required: true
  },
  // 模板状态
  templateState: {
    type: Object,
    required: true
  },
  // 获取元素样式的方法
  getElementStyle: {
    type: Function,
    required: true
  },
  // 获取证书样式的方法
  getCertificateStyle: {
    type: Function,
    required: true
  }
})

// 定义 emits
const emit = defineEmits(['select-element'])

/**
 * 格式化日期显示
 */
const formatDate = (dateString) => {
  if (!dateString) return 'YYYY年MM月DD日'
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

/**
 * 判断是否使用自定义模板
 */
const isCustomTemplate = computed(() => {
  return props.templateState.templateType === 'custom'
})

/**
 * 处理元素点击
 * @param {string} elementKey - 元素键名
 * @param {Event} event - 点击事件
 */
const handleElementClick = (elementKey, event) => {
  event.stopPropagation()
  emit('select-element', elementKey)
}

/**
 * 判断元素是否被选中
 * @param {string} elementKey - 元素键名
 */
const isElementSelected = (elementKey) => {
  return props.templateState.selectedElement === elementKey
}

/**
 * 文字元素配置
 * 定义每个文字元素的显示内容和默认文本
 */
const textElements = [
  {
    key: 'title',
    defaultText: '证书标题',
    content: (data) => data.title || '证书标题'
  },
  {
    key: 'recipientName',
    defaultText: '获得者姓名',
    content: (data) => data.recipientName || '获得者姓名'
  },
  {
    key: 'courseName',
    defaultText: '课程名称',
    content: (data) => data.courseName || '课程名称'
  },
  {
    key: 'completionDate',
    defaultText: 'YYYY年MM月DD日',
    content: (data) => formatDate(data.completionDate)
  },
  {
    key: 'instructorName',
    defaultText: '讲师姓名',
    content: (data) => data.instructorName || '讲师姓名'
  },
  {
    key: 'organization',
    defaultText: '颁发机构',
    content: (data) => data.organization || '颁发机构'
  }
]
</script>

<template>
  <div class="certificate-preview">
    <!-- 预览区域标题 -->
    <div class="preview-header">
      <h3>证书预览</h3>
      <p class="subtitle">
        {{ isCustomTemplate ? '自定义模板模式' : '预设模板模式' }} - 点击文字可调整位置
      </p>
    </div>

    <!-- 证书容器 -->
    <div class="preview-container">
      <!-- 证书主体 -->
      <div class="certificate" :style="getCertificateStyle()">
        <!-- 自定义模板背景 -->
        <div
          v-if="isCustomTemplate && templateState.customTemplateImage"
          class="certificate-custom"
        >
          <img
            :src="templateState.customTemplateImage"
            alt="自定义证书模板"
            class="custom-background"
          />

          <!-- 动态文字元素 -->
          <div
            v-for="element in textElements"
            :key="element.key"
            class="text-element"
            :class="{ selected: isElementSelected(element.key) }"
            :style="getElementStyle(element.key)"
            @click="handleElementClick(element.key, $event)"
          >
            {{ element.content(certificateData) }}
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

            <!-- 动态文字元素 -->
            <div
              v-for="element in textElements"
              :key="element.key"
              class="text-element"
              :class="[
                'preset-element',
                { selected: isElementSelected(element.key) }
              ]"
              :style="getElementStyle(element.key)"
              @click="handleElementClick(element.key, $event)"
            >
              <template v-if="element.key === 'title'">
                <h1>{{ element.content(certificateData) }}</h1>
              </template>
              <template v-else-if="element.key === 'recipientName'">
                <h2>{{ element.content(certificateData) }}</h2>
              </template>
              <template v-else-if="element.key === 'courseName'">
                <p>
                  已顺利完成
                  <span class="highlight">{{ element.content(certificateData) }}</span>
                  的学习并通过考核
                </p>
              </template>
              <template v-else-if="element.key === 'completionDate'">
                <p>
                  <span class="date-label">完成日期：</span>
                  <span class="date-value">{{ element.content(certificateData) }}</span>
                </p>
              </template>
              <template v-else-if="element.key === 'instructorName'">
                <div class="signature-item">
                  <div class="signature-line"></div>
                  <p class="signature-label">讲师签名</p>
                  <p class="signature-name">{{ element.content(certificateData) }}</p>
                </div>
              </template>
              <template v-else-if="element.key === 'organization'">
                <div class="organization-seal">
                  <p class="organization-name">{{ element.content(certificateData) }}</p>
                  <div class="seal">★</div>
                </div>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 使用提示 -->
    <div class="usage-tip">
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      >
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="16" x2="12" y2="12"></line>
        <line x1="12" y1="8" x2="12.01" y2="8"></line>
      </svg>
      <span>点击证书上的文字元素，然后在左侧调整位置</span>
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
  background-color: #ffffff;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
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
  object-fit: cover;
}

.text-element {
  position: absolute;
  cursor: pointer;
  transition: all 0.2s ease;
  user-select: none;
}

.text-element:hover {
  outline: 2px dashed rgba(52, 152, 219, 0.5);
  outline-offset: 4px;
}

.text-element.selected {
  outline: 2px solid #3498db;
  outline-offset: 4px;
  background-color: rgba(52, 152, 219, 0.1);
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
  cursor: pointer;
  transition: all 0.2s ease;
  user-select: none;
}

.preset-element:hover {
  outline: 2px dashed rgba(52, 152, 219, 0.5);
  outline-offset: 4px;
}

.preset-element.selected {
  outline: 2px solid #3498db;
  outline-offset: 4px;
  background-color: rgba(52, 152, 219, 0.1);
}

.preset-element h1 {
  font-size: 42px;
  font-weight: 700;
  letter-spacing: 8px;
  font-family: 'Georgia', serif;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
  margin: 0;
}

.preset-element h2 {
  font-size: 36px;
  font-weight: 600;
  margin: 0;
  padding-bottom: 10px;
}

.preset-element p {
  font-size: 16px;
  line-height: 1.8;
  margin: 0;
}

.highlight {
  font-weight: 600;
  font-size: 18px;
}

.date-label {
  font-weight: 500;
}

.date-value {
  font-weight: 600;
}

.signature-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.signature-line {
  width: 180px;
  height: 2px;
  background-color: #8b7355;
  margin-bottom: 8px;
}

.signature-label {
  font-size: 14px;
  color: #7f8c8d;
  margin: 0;
}

.signature-name {
  font-size: 16px;
  font-weight: 600;
  margin: 0;
}

.organization-seal {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.organization-name {
  font-size: 16px;
  font-weight: 600;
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

/* 使用提示 */
.usage-tip {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 20px;
  padding: 12px 16px;
  background-color: #d5f4e6;
  border-left: 4px solid #27ae60;
  border-radius: 4px;
  color: #1e8449;
  font-size: 13px;
}

.usage-tip svg {
  flex-shrink: 0;
}
</style>
