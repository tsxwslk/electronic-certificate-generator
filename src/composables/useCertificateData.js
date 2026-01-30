/**
 * useCertificateData
 * 证书数据管理 composable
 *
 * 职责：
 * - 管理证书的响应式数据
 * - 提供数据重置功能
 * - 提供数据验证功能
 *
 * @returns {Object} 证书数据和相关方法
 */
import { reactive, computed } from 'vue'

export function useCertificateData() {
  /**
   * 证书数据对象
   * 使用 reactive 创建响应式对象
   */
  const certificateData = reactive({
    title: '结业证书',
    recipientName: '',
    courseName: '',
    completionDate: '',
    instructorName: '',
    organization: ''
  })

  /**
   * 重置证书数据到初始状态
   */
  const resetCertificateData = () => {
    certificateData.title = '结业证书'
    certificateData.recipientName = ''
    certificateData.courseName = ''
    certificateData.completionDate = ''
    certificateData.instructorName = ''
    certificateData.organization = ''
  }

  /**
   * 验证证书数据是否完整
   * @returns {boolean} 验证结果
   */
  const validateCertificateData = () => {
    return !!(
      certificateData.title &&
      certificateData.recipientName &&
      certificateData.courseName
    )
  }

  /**
   * 计算属性 - 检查证书是否准备好生成
   */
  const isReadyForGeneration = computed(() => {
    return validateCertificateData()
  })

  return {
    certificateData,
    resetCertificateData,
    validateCertificateData,
    isReadyForGeneration
  }
}
