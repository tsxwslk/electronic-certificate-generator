/**
 * useCertificateTemplate
 * 证书模板管理 composable
 *
 * 职责：
 * - 管理当前选中的模板类型（预设/自定义）
 * - 管理自定义模板图片
 * - 管理各文字元素的位置配置
 * - 提供位置调整方法
 *
 * @returns {Object} 模板数据和相关方法
 */
import { reactive, computed, watch } from 'vue'

export function useCertificateTemplate() {
  /**
   * 文字元素位置配置的类型定义
   * @typedef {Object} PositionConfig
   * @property {number} top - 距离顶部的百分比 (0-100)
   * @property {number} left - 距离左侧的百分比 (0-100)
   * @property {number} fontSize - 字体大小 (px)
   * @property {string} color - 字体颜色
   */

  /**
   * 默认位置配置
   * 所有文字元素的默认位置和样式
   */
  const defaultPositions = {
    title: { top: 15, left: 50, fontSize: 42, color: '#8b7355' },
    recipientName: { top: 35, left: 50, fontSize: 36, color: '#2c3e50' },
    courseName: { top: 50, left: 50, fontSize: 18, color: '#5a4a3a' },
    completionDate: { top: 65, left: 50, fontSize: 16, color: '#5a4a3a' },
    instructorName: { top: 80, left: 25, fontSize: 16, color: '#2c3e50' },
    organization: { top: 80, left: 75, fontSize: 16, color: '#8b7355' }
  }

  /**
   * 模板状态
   */
  const templateState = reactive({
    // 当前模板类型：'preset' | 'custom'
    templateType: 'preset',

    // 自定义模板图片 URL
    customTemplateImage: '',

    // 各文字元素的位置配置
    positions: JSON.parse(JSON.stringify(defaultPositions)),

    // 当前选中的文字元素（用于编辑位置）
    selectedElement: null,

    // 证书尺寸配置（单位：像素）
    certificateSize: {
      width: 800,
      height: 566 // A4 比例约 1.414:1
    }
  })

  /**
   * 更新证书尺寸
   * @param {number} width - 宽度（px）
   * @param {number} height - 高度（px）
   */
  const updateCertificateSize = (width, height) => {
    templateState.certificateSize.width = width
    templateState.certificateSize.height = height
  }

  /**
   * 获取证书容器样式（计算属性，确保响应式更新）
   */
  const certificateStyle = computed(() => {
    return {
      width: `${templateState.certificateSize.width}px`,
      height: `${templateState.certificateSize.height}px`,
      maxWidth: '100%'
    }
  })

  /**
   * 获取证书容器样式（兼容性方法，返回计算属性的值）
   * @returns {Object} CSS 样式对象
   */
  const getCertificateStyle = () => {
    return certificateStyle.value
  }

  /**
   * 更新文字元素的位置
   * @param {string} elementKey - 元素键名
   * @param {Partial<PositionConfig>} position - 新的位置配置
   */
  const updatePosition = (elementKey, position) => {
    if (templateState.positions[elementKey]) {
      Object.assign(templateState.positions[elementKey], position)
    }
  }

  /**
   * 设置自定义模板图片
   * @param {string} imageUrl - 图片 URL
   */
  const setCustomTemplate = (imageUrl) => {
    templateState.customTemplateImage = imageUrl
    templateState.templateType = 'custom'
  }

  /**
   * 切换到预设模板
   */
  const usePresetTemplate = () => {
    templateState.templateType = 'preset'
    templateState.customTemplateImage = ''
    // 重置位置到默认值
    templateState.positions = JSON.parse(JSON.stringify(defaultPositions))
  }

  /**
   * 选中文字元素进行编辑
   * @param {string} elementKey - 元素键名
   */
  const selectElement = (elementKey) => {
    templateState.selectedElement = elementKey
  }

  /**
   * 取消选中
   */
  const deselectElement = () => {
    templateState.selectedElement = null
  }

  /**
   * 重置所有位置到默认值
   */
  const resetPositions = () => {
    templateState.positions = JSON.parse(JSON.stringify(defaultPositions))
  }

  /**
   * 计算属性 - 当前选中的元素位置配置
   */
  const currentPosition = computed(() => {
    if (!templateState.selectedElement) return null
    return templateState.positions[templateState.selectedElement]
  })

  /**
   * 计算属性 - 是否使用自定义模板
   */
  const isCustomTemplate = computed(() => {
    return templateState.templateType === 'custom'
  })

  /**
   * 获取元素的位置样式（用于 CSS）
   * @param {string} elementKey - 元素键名
   * @returns {Object} CSS 样式对象
   */
  const getElementStyle = (elementKey) => {
    const position = templateState.positions[elementKey]
    if (!position) return {}

    return {
      position: 'absolute',
      top: `${position.top}%`,
      left: `${position.left}%`,
      transform: 'translate(-50%, -50%)',
      fontSize: `${position.fontSize}px`,
      color: position.color
    }
  }

  return {
    // 状态
    templateState,
    currentPosition,
    isCustomTemplate,
    certificateStyle,

    // 方法
    updatePosition,
    updateCertificateSize,
    getCertificateStyle,
    setCustomTemplate,
    usePresetTemplate,
    selectElement,
    deselectElement,
    resetPositions,
    getElementStyle
  }
}
