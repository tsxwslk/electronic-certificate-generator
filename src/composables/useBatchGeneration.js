/**
 * useBatchGeneration
 * 证书批量生成 composable
 *
 * 职责：
 * - 解析上传的数据文件（Excel、CSV、JSON）
 * - 替换证书模板中的变量占位符
 * - 批量生成证书图片
 * - 批量导出证书
 *
 * @returns {Object} 批量生成相关的方法和状态
 */
import { ref, computed } from 'vue'
import * as XLSX from 'xlsx'
import html2canvas from 'html2canvas'

/**
 * 批量生成状态管理
 */
export function useBatchGeneration() {
  // 上传的数据
  const uploadedData = ref([])

  // 正在处理标志
  const isProcessing = ref(false)

  // 处理进度
  const progress = ref({
    current: 0,
    total: 0,
    message: ''
  })

  /**
   * 解析上传的文件
   * @param {File} file - 上传的文件对象
   * @returns {Promise<Object>} 解析结果
   */
  const parseUploadedFile = async (file) => {
    try {
      const fileName = file.name.toLowerCase()
      const fileExtension = fileName.slice(fileName.lastIndexOf('.'))

      // 根据文件类型选择解析方法
      if (fileExtension === '.xlsx' || fileExtension === '.xls') {
        return await parseExcelFile(file)
      } else if (fileExtension === '.csv') {
        return await parseCSVFile(file)
      } else if (fileExtension === '.json') {
        return await parseJSONFile(file)
      } else {
        return {
          success: false,
          message: '不支持的文件格式，请上传 Excel (.xlsx, .xls)、CSV 或 JSON 文件'
        }
      }
    } catch (error) {
      console.error('解析文件失败:', error)
      return {
        success: false,
        message: '文件解析失败：' + error.message
      }
    }
  }

  /**
   * 解析 Excel 文件
   * @param {File} file - Excel 文件对象
   * @returns {Promise<Object>} 解析结果
   */
  const parseExcelFile = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()

      reader.onload = (e) => {
        try {
          const data = new Uint8Array(e.target.result)
          const workbook = XLSX.read(data, { type: 'array' })

          // 获取第一个工作表
          const firstSheetName = workbook.SheetNames[0]
          const worksheet = workbook.Sheets[firstSheetName]

          // 转换为 JSON 数组
          const jsonData = XLSX.utils.sheet_to_json(worksheet, {
            defval: '' // 空单元格默认值
          })

          if (jsonData.length === 0) {
            resolve({
              success: false,
              message: 'Excel 文件中没有数据'
            })
            return
          }

          // 验证数据格式
          const validationResult = validateData(jsonData)
          if (!validationResult.valid) {
            resolve({
              success: false,
              message: validationResult.message
            })
            return
          }

          uploadedData.value = jsonData
          resolve({
            success: true,
            data: jsonData,
            message: `成功解析 ${jsonData.length} 条数据`
          })
        } catch (error) {
          reject({
            success: false,
            message: 'Excel 文件解析失败：' + error.message
          })
        }
      }

      reader.onerror = () => {
        reject({
          success: false,
          message: '文件读取失败'
        })
      }

      reader.readAsArrayBuffer(file)
    })
  }

  /**
   * 解析 CSV 文件
   * @param {File} file - CSV 文件对象
   * @returns {Promise<Object>} 解析结果
   */
  const parseCSVFile = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()

      reader.onload = (e) => {
        try {
          const text = e.target.result
          const workbook = XLSX.read(text, { type: 'binary' })

          // 获取第一个工作表
          const firstSheetName = workbook.SheetNames[0]
          const worksheet = workbook.Sheets[firstSheetName]

          // 转换为 JSON 数组
          const jsonData = XLSX.utils.sheet_to_json(worksheet, {
            defval: ''
          })

          if (jsonData.length === 0) {
            resolve({
              success: false,
              message: 'CSV 文件中没有数据'
            })
            return
          }

          // 验证数据格式
          const validationResult = validateData(jsonData)
          if (!validationResult.valid) {
            resolve({
              success: false,
              message: validationResult.message
            })
            return
          }

          uploadedData.value = jsonData
          resolve({
            success: true,
            data: jsonData,
            message: `成功解析 ${jsonData.length} 条数据`
          })
        } catch (error) {
          reject({
            success: false,
            message: 'CSV 文件解析失败：' + error.message
          })
        }
      }

      reader.onerror = () => {
        reject({
          success: false,
          message: '文件读取失败'
        })
      }

      reader.readAsBinaryString(file)
    })
  }

  /**
   * 解析 JSON 文件
   * @param {File} file - JSON 文件对象
   * @returns {Promise<Object>} 解析结果
   */
  const parseJSONFile = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()

      reader.onload = (e) => {
        try {
          const jsonData = JSON.parse(e.target.result)

          // 验证是否为数组
          if (!Array.isArray(jsonData)) {
            resolve({
              success: false,
              message: 'JSON 文件格式不正确，应为对象数组'
            })
            return
          }

          if (jsonData.length === 0) {
            resolve({
              success: false,
              message: 'JSON 文件中没有数据'
            })
            return
          }

          // 验证数据格式
          const validationResult = validateData(jsonData)
          if (!validationResult.valid) {
            resolve({
              success: false,
              message: validationResult.message
            })
            return
          }

          uploadedData.value = jsonData
          resolve({
            success: true,
            data: jsonData,
            message: `成功解析 ${jsonData.length} 条数据`
          })
        } catch (error) {
          reject({
            success: false,
            message: 'JSON 文件解析失败：' + error.message
          })
        }
      }

      reader.onerror = () => {
        reject({
          success: false,
          message: '文件读取失败'
        })
      }

      reader.readAsText(file)
    })
  }

  /**
   * 验证数据格式
   * @param {Array} data - 待验证的数据
   * @returns {Object} 验证结果
   */
  const validateData = (data) => {
    if (!data || data.length === 0) {
      return { valid: false, message: '数据为空' }
    }

    // 检查第一条数据是否为对象
    if (typeof data[0] !== 'object' || data[0] === null) {
      return { valid: false, message: '数据格式不正确，每行应为对象' }
    }

    return { valid: true }
  }

  /**
   * 从数据中提取所有可用的变量名
   * @returns {Array<string>} 变量名数组
   */
  const extractVariables = () => {
    if (uploadedData.value.length === 0) return []

    // 从第一条数据中提取所有键名
    return Object.keys(uploadedData.value[0])
  }

  /**
   * 替换文本中的变量占位符
   * @param {string} text - 包含占位符的文本
   * @param {Object} data - 数据对象
   * @returns {string} 替换后的文本
   *
   * @example
   * replaceVariables('亲爱的${name}，恭喜获得${title}', {name: '张三', title: '结业证书'})
   * // 返回: '亲爱的张三，恭喜获得结业证书'
   */
  const replaceVariables = (text, data) => {
    if (!text) return ''

    // 匹配 ${variableName} 格式的占位符
    return text.replace(/\$\{(\w+)\}/g, (match, variableName) => {
      // 如果数据中有该字段，返回对应的值；否则返回原始占位符
      return data[variableName] !== undefined && data[variableName] !== ''
        ? data[variableName]
        : match
    })
  }

  /**
   * 批量生成并导出证书
   * @param {Object} certificateElement - 证书 DOM 元素
   * @param {Array} fields - 证书字段配置
   * @param {Function} updateFieldText - 更新字段文本的方法
   * @param {string} format - 导出格式 ('png' | 'jpeg')
   * @returns {Promise<Object>} 导出结果
   */
  const batchExport = async (
    certificateElement,
    fields,
    updateFieldText,
    format = 'png'
  ) => {
    if (!certificateElement) {
      return { success: false, message: '未找到证书元素' }
    }

    if (uploadedData.value.length === 0) {
      return { success: false, message: '没有可用的数据，请先上传文件' }
    }

    isProcessing.value = true
    progress.value = {
      current: 0,
      total: uploadedData.value.length,
      message: '准备生成证书...'
    }

    try {
      const results = []
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5)

      // 保存原始字段文本
      const originalTexts = {}
      fields.forEach(field => {
        originalTexts[field.id] = field.text
      })

      // 遍历每条数据，生成对应的证书
      for (let i = 0; i < uploadedData.value.length; i++) {
        const rowData = uploadedData.value[i]

        // 更新进度
        progress.value = {
          current: i + 1,
          total: uploadedData.value.length,
          message: `正在生成第 ${i + 1}/${uploadedData.value.length} 张证书...`
        }

        // 替换所有字段中的变量
        fields.forEach(field => {
          if (field.text && field.text.includes('${')) {
            const replacedText = replaceVariables(field.text, rowData)
            updateFieldText(field.id, replacedText)
          }
        })

        // 等待 DOM 更新
        await new Promise(resolve => setTimeout(resolve, 100))

        // 生成证书图片
        const canvas = await html2canvas(certificateElement, {
          scale: 2,
          useCORS: true,
          allowTaint: true,
          backgroundColor: null,
          logging: false
        })

        // 转换为图片数据
        const imageData = canvas.toDataURL(`image/${format}`, 0.95)

        // 生成文件名（尝试从数据中提取标识字段，如 name、id 等）
        const identifier =
          rowData.name ||
          rowData.姓名 ||
          rowData.username ||
          rowData.id ||
          `第${i + 1}张`
        const fileName = `证书_${identifier}_${timestamp}.${format}`

        // 下载图片
        const link = document.createElement('a')
        link.href = imageData
        link.download = fileName
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)

        results.push({
          index: i + 1,
          fileName: fileName,
          data: rowData
        })
      }

      // 恢复原始字段文本
      await new Promise(resolve => setTimeout(resolve, 100))
      fields.forEach(field => {
        updateFieldText(field.id, originalTexts[field.id])
      })

      isProcessing.value = false

      return {
        success: true,
        message: `成功导出 ${results.length} 张证书`,
        results: results
      }
    } catch (error) {
      console.error('批量导出失败:', error)
      isProcessing.value = false

      return {
        success: false,
        message: '批量导出失败：' + error.message
      }
    }
  }

  /**
   * 清空上传的数据
   */
  const clearData = () => {
    uploadedData.value = []
    progress.value = {
      current: 0,
      total: 0,
      message: ''
    }
  }

  // 计算属性：数据数量
  const dataCount = computed(() => uploadedData.value.length)

  // 计算属性：是否有数据
  const hasData = computed(() => uploadedData.value.length > 0)

  // 计算属性：可用的变量列表
  const availableVariables = computed(() => extractVariables())

  return {
    // 状态
    uploadedData,
    isProcessing,
    progress,
    dataCount,
    hasData,
    availableVariables,

    // 方法
    parseUploadedFile,
    replaceVariables,
    batchExport,
    clearData
  }
}
