/**
 * useConfigImportExport
 * 证书配置导入导出 composable
 *
 * 职责：
 * - 导出证书配置为 JSON 文件
 * - 从 JSON 文件导入证书配置
 *
 * @returns {Object} 导入导出方法
 */

/**
 * 导出证书配置为 JSON 文件
 * @param {Object} configData - 完整的配置数据
 * @param {Object} templateState - 模板状态
 * @param {Array} fields - 字段数据
 */
export const exportConfig = (configData, templateState, fields) => {
  try {
    // 构建完整的配置对象
    const fullConfig = {
      version: '1.0.0',
      exportTime: new Date().toISOString(),
      template: {
        type: templateState.templateType,
        customImage: templateState.customTemplateImage,
        size: templateState.certificateSize
      },
      fields: fields.map(field => ({
        id: field.id,
        label: field.label,
        text: field.text,
        placeholder: field.placeholder,
        isFixed: field.isFixed,
        position: { ...field.position },
        style: { ...field.style }
      }))
    }

    // 转换为 JSON 字符串
    const jsonString = JSON.stringify(fullConfig, null, 2)

    // 创建 Blob 对象
    const blob = new Blob([jsonString], { type: 'application/json' })

    // 创建下载链接
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url

    // 生成文件名（包含时间戳）
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5)
    link.download = `证书配置_${timestamp}.json`

    // 触发下载
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    // 释放 URL 对象
    URL.revokeObjectURL(url)

    return { success: true, message: '配置导出成功' }
  } catch (error) {
    console.error('导出配置失败:', error)
    return { success: false, message: '配置导出失败', error }
  }
}

/**
 * 从 JSON 文件导入证书配置
 * @param {File} file - JSON 文件对象
 * @returns {Promise<Object>} 导入结果
 */
export const importConfig = (file) => {
  return new Promise((resolve, reject) => {
    // 验证文件类型
    if (!file) {
      reject({ success: false, message: '请选择文件' })
      return
    }

    if (file.type !== 'application/json' && !file.name.endsWith('.json')) {
      reject({ success: false, message: '请选择 JSON 格式的文件' })
      return
    }

    // 读取文件
    const reader = new FileReader()

    reader.onload = (e) => {
      try {
        const jsonString = e.target?.result
        if (!jsonString) {
          throw new Error('文件内容为空')
        }

        // 解析 JSON
        const config = JSON.parse(jsonString)

        // 验证配置格式
        if (!config.template || !config.fields) {
          throw new Error('配置文件格式不正确')
        }

        resolve({ success: true, data: config, message: '配置导入成功' })
      } catch (error) {
        console.error('导入配置失败:', error)
        reject({ success: false, message: '配置文件解析失败', error })
      }
    }

    reader.onerror = () => {
      reject({ success: false, message: '文件读取失败' })
    }

    reader.readAsText(file)
  })
}

/**
 * 应用导入的配置
 * @param {Object} config - 导入的配置对象
 * @param {Function} setTemplateType - 设置模板类型的函数
 * @param {Function} setCustomTemplate - 设置自定义模板的函数
 * @param {Function} updateCertificateSize - 更新证书尺寸的函数
 * @param {Function} setFields - 设置字段的函数
 */
export const applyImportedConfig = (
  config,
  { setTemplateType, setCustomTemplate, updateCertificateSize, setFields }
) => {
  try {
    // 应用模板配置
    if (config.template) {
      if (config.template.type === 'custom' && config.template.customImage) {
        setCustomTemplate(config.template.customImage)
      } else {
        setTemplateType(config.template.type)
      }

      // 应用证书尺寸
      if (config.template.size) {
        updateCertificateSize(config.template.size.width, config.template.size.height)
      }
    }

    // 应用字段配置
    if (config.fields && Array.isArray(config.fields)) {
      setFields(config.fields)
    }

    return { success: true, message: '配置应用成功' }
  } catch (error) {
    console.error('应用配置失败:', error)
    return { success: false, message: '配置应用失败', error }
  }
}
