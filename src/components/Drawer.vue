<script setup>
/**
 * 抽屉组件
 * 从屏幕右侧滑入的浮动面板
 */
import { watch, nextTick } from 'vue'

// 定义 props
const props = defineProps({
  // 是否显示抽屉
  modelValue: {
    type: Boolean,
    default: false
  },
  // 抽屉标题
  title: {
    type: String,
    default: ''
  },
  // 抽屉宽度
  width: {
    type: String,
    default: '400px'
  },
  // 是否点击遮罩关闭
  closeOnClickModal: {
    type: Boolean,
    default: true
  }
})

// 定义 emits
const emit = defineEmits(['update:modelValue', 'close'])

/**
 * 关闭抽屉
 */
const close = () => {
  emit('update:modelValue', false)
  emit('close')
}

/**
 * 处理遮罩点击
 */
const handleModalClick = () => {
  if (props.closeOnClickModal) {
    close()
  }
}

/**
 * 监听抽屉打开状态，处理 body 滚动锁定
 */
watch(
  () => props.modelValue,
  (isOpen) => {
    if (isOpen) {
      // 锁定 body 滚动
      document.body.style.overflow = 'hidden'
    } else {
      // 恢复 body 滚动
      document.body.style.overflow = ''
    }
  }
)
</script>

<template>
  <Teleport to="body">
    <!-- 遮罩层 -->
    <Transition name="modal-fade">
      <div
        v-if="modelValue"
        class="drawer-modal"
        @click="handleModalClick"
      ></div>
    </Transition>

    <!-- 抽屉主体 -->
    <Transition name="drawer-slide">
      <div
        v-if="modelValue"
        class="drawer"
        :style="{ width }"
      >
        <!-- 抽屉头部 -->
        <header class="drawer-header">
          <h3 class="drawer-title">{{ title }}</h3>
          <button
            class="close-button"
            @click="close"
            aria-label="关闭"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </header>

        <!-- 抽屉内容 -->
        <div class="drawer-body">
          <slot></slot>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
/* 遮罩层样式 */
.drawer-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1000;
}

/* 抽屉容器样式 */
.drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  background-color: #ffffff;
  box-shadow: -4px 0 16px rgba(0, 0, 0, 0.15);
  z-index: 1001;
  display: flex;
  flex-direction: column;
}

/* 抽屉头部 */
.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid #e0e0e0;
  background-color: #ffffff;
}

.drawer-title {
  font-size: 18px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0;
}

.close-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: none;
  background-color: transparent;
  color: #7f8c8d;
  cursor: pointer;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.close-button:hover {
  background-color: #ecf0f1;
  color: #2c3e50;
}

.close-button:active {
  transform: scale(0.95);
}

/* 抽屉内容区 */
.drawer-body {
  flex: 1;
  overflow-y: auto;
  padding: 0;
}

/* 遮罩淡入淡出动画 */
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.3s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

/* 抽屉滑入滑出动画 */
.drawer-slide-enter-active,
.drawer-slide-leave-active {
  transition: transform 0.3s ease;
}

.drawer-slide-enter-from,
.drawer-slide-leave-to {
  transform: translateX(100%);
}
</style>
