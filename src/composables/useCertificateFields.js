/**
 * useCertificateFields
 * 证书内容字段管理 composable
 *
 * 职责：
 * - 管理所有证书内容字段（固定字段 + 自定义字段）
 * - 提供字段的增删改查方法
 * - 管理每个字段的位置和样式配置
 *
 * @returns {Object} 字段数据和相关方法
 */
import { reactive, computed } from 'vue'

/**
 * 默认位置和样式配置
 */
const defaultFieldConfig = {
  position: {
    top: 50,
    left: 50
  },
  style: {
    fontSize: 16,
    fontFamily: 'Microsoft YaHei',
    color: '#2c3e50',
    fontWeight: 'normal',
    fontStyle: 'normal'
  }
}

/**
 * 固定字段的默认配置
 */
const fixedFieldsDefaults = {
  title: {
    id: 'title',
    label: '证书标题',
    text: '结业证书',
    isFixed: true,
    ...defaultFieldConfig,
    position: { top: 15, left: 50 },
    style: { fontSize: 42, fontFamily: 'Georgia', color: '#8b7355', fontWeight: 'bold' }
  },
  recipientName: {
    id: 'recipientName',
    label: '获得者姓名',
    text: '',
    placeholder: '请输入获得者姓名',
    isFixed: true,
    ...defaultFieldConfig,
    position: { top: 35, left: 50 },
    style: { fontSize: 36, color: '#2c3e50', fontWeight: '600' }
  },
  completionDate: {
    id: 'completionDate',
    label: '完成日期',
    text: '',
    placeholder: 'YYYY年MM月DD日',
    isFixed: true,
    ...defaultFieldConfig,
    position: { top: 65, left: 50 },
    style: { fontSize: 16, color: '#5a4a3a' }
  },
  organization: {
    id: 'organization',
    label: '颁发机构',
    text: '',
    placeholder: '请输入颁发机构名称',
    isFixed: true,
    ...defaultFieldConfig,
    position: { top: 80, left: 75 },
    style: { fontSize: 16, color: '#8b7355', fontWeight: '600' }
  }
}

export function useCertificateFields() {
  /**
   * 证书字段状态
   */
  const fieldsState = reactive({
    // 所有字段（固定 + 自定义）
    fields: [],
    // 下一个自定义字段的 ID
    nextCustomId: 1
  })

  /**
   * 初始化固定字段
   */
  const initFixedFields = () => {
    fieldsState.fields = Object.values(fixedFieldsDefaults).map(field => ({ ...field }))
  }

  /**
   * 获取所有字段
   */
  const allFields = computed(() => {
    return fieldsState.fields
  })

  /**
   * 获取固定字段
   */
  const fixedFields = computed(() => {
    return fieldsState.fields.filter(field => field.isFixed)
  })

  /**
   * 获取自定义字段
   */
  const customFields = computed(() => {
    return fieldsState.fields.filter(field => !field.isFixed)
  })

  /**
   * 根据ID获取字段
   * @param {string|number} id - 字段ID
   * @returns {Object|null} 字段对象
   */
  const getFieldById = (id) => {
    return fieldsState.fields.find(field => field.id === id) || null
  }

  /**
   * 更新字段文本
   * @param {string|number} id - 字段ID
   * @param {string} text - 新文本
   */
  const updateFieldText = (id, text) => {
    const field = getFieldById(id)
    if (field) {
      field.text = text
    }
  }

  /**
   * 更新字段位置
   * @param {string|number} id - 字段ID
   * @param {Object} position - 位置配置 {top, left}
   */
  const updateFieldPosition = (id, position) => {
    const field = getFieldById(id)
    if (field && position) {
      Object.assign(field.position, position)
    }
  }

  /**
   * 更新字段样式
   * @param {string|number} id - 字段ID
   * @param {Object} style - 样式配置
   */
  const updateFieldStyle = (id, style) => {
    const field = getFieldById(id)
    if (field && style) {
      Object.assign(field.style, style)
    }
  }

  /**
   * 添加自定义字段
   * @returns {Object} 新添加的字段
   */
  const addCustomField = () => {
    const currentId = fieldsState.nextCustomId++
    const newField = {
      id: `custom_${currentId}`,
      label: `自定义内容 ${currentId}`,
      text: '',
      placeholder: '请输入内容',
      isFixed: false,
      ...defaultFieldConfig,
      position: { ...defaultFieldConfig.position },
      style: { ...defaultFieldConfig.style }
    }

    fieldsState.fields.push(newField)
    return newField
  }

  /**
   * 删除自定义字段
   * @param {string|number} id - 字段ID
   * @returns {boolean} 是否删除成功
   */
  const deleteCustomField = (id) => {
    const field = getFieldById(id)
    if (field && !field.isFixed) {
      const index = fieldsState.fields.findIndex(f => f.id === id)
      fieldsState.fields.splice(index, 1)
      return true
    }
    return false
  }

  /**
   * 重置所有字段到默认值
   */
  const resetAllFields = () => {
    initFixedFields()
  }

  /**
   * 格式化日期显示
   * @param {string} dateString - 日期字符串
   * @returns {string} 格式化后的日期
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
   * 获取字段的显示文本
   * @param {Object} field - 字段对象
   * @returns {string} 显示文本
   */
  const getFieldDisplayText = (field) => {
    if (!field.text) {
      return field.placeholder || ''
    }

    // 特殊处理日期字段
    if (field.id === 'completionDate') {
      return formatDate(field.text)
    }

    return field.text
  }

  /**
   * 获取字段的样式对象（用于 CSS）
   * @param {Object} field - 字段对象
   * @returns {Object} CSS 样式对象
   */
  const getFieldStyle = (field) => {
    if (!field) return {}

    return {
      position: 'absolute',
      top: `${field.position.top}%`,
      left: `${field.position.left}%`,
      transform: 'translate(-50%, -50%)',
      fontSize: `${field.style.fontSize}px`,
      fontFamily: field.style.fontFamily,
      color: field.style.color,
      fontWeight: field.style.fontWeight,
      fontStyle: field.style.fontStyle
    }
  }

  // 初始化固定字段
  initFixedFields()

  return {
    // 状态
    fieldsState,
    allFields,
    fixedFields,
    customFields,

    // 方法
    getFieldById,
    updateFieldText,
    updateFieldPosition,
    updateFieldStyle,
    addCustomField,
    deleteCustomField,
    resetAllFields,
    getFieldDisplayText,
    getFieldStyle
  }
}
