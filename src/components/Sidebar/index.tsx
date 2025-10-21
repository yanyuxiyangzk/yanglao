import { useState, useEffect, useRef } from 'react'
import { MessageCircle, Phone, ArrowUp, X, Bot } from 'lucide-react'
import { LazyImageWrapper } from '@/components/LazyImage'

const Sidebar = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [showQR, setShowQR] = useState(false)
  const [showChat, setShowChat] = useState(false)

  // 新增：环境变量配置与占位符
  const qrUrl = (import.meta as any)?.env?.VITE_WECHAT_QR_URL as string | undefined
  const chatSrc = (import.meta as any)?.env?.VITE_CHAT_IFRAME_SRC as string | undefined
  const chatInputRef = useRef<HTMLInputElement | null>(null)

  // 无障碍：支持 ESC 关闭弹窗
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowQR(false)
        setShowChat(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  // 监听滚动事件，控制返回顶部按钮显示
  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handlePhoneClick = () => {
    window.location.href = 'tel:400-123-4567'
  }

  const handleWechatClick = () => {
    setShowQR(!showQR)
  }

  const handleChatClick = () => {
    setShowChat(!showChat)
    // 打开聊天时聚焦输入框，便于键盘输入
    setTimeout(() => chatInputRef.current?.focus(), 0)
  }

  const closeQR = () => setShowQR(false)
  const closeChat = () => setShowChat(false)

  return (
    <div className="fixed right-4 md:right-6 bottom-4 md:bottom-6 z-50" aria-label="页面侧边悬浮功能">
      {/* 微信二维码弹窗 */}
      {showQR && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wechat-dialog-title"
          onClick={closeQR}
        >
          <div
            className="bg-white rounded-lg p-6 md:p-8 max-w-sm mx-4 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeQR}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-300 rounded"
              aria-label="关闭微信二维码"
              title="关闭"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="text-center">
              <h3 id="wechat-dialog-title" className="text-xl md:text-2xl font-semibold mb-6">微信咨询</h3>
              <div className="w-56 h-56 md:w-64 md:h-64 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-6 overflow-hidden">
                {/* 若配置了二维码地址，则展示图片，否则展示占位方块 */}
                {qrUrl ? (
                  <LazyImageWrapper
                    src={qrUrl}
                    alt="客服微信二维码"
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="text-center text-gray-500">
                    <div className="w-20 h-20 bg-gray-300 rounded mx-auto mb-3" aria-hidden="true"></div>
                    <p className="text-base md:text-lg">扫码添加客服微信</p>
                  </div>
                )}
              </div>
              <p className="text-base md:text-lg text-gray-600 mb-2">扫描二维码添加客服微信</p>
              <p className="text-sm md:text-base text-gray-500">工作时间：9:00-18:00</p>
            </div>
          </div>
        </div>
      )}

      {/* AI客服弹窗 */}
      {showChat && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="chat-dialog-title"
          onClick={closeChat}
        >
          <div
            className="bg-white rounded-lg w-96 h-96 md:w-[500px] md:h-[500px] mx-4 relative flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 md:p-6 border-b">
              <h3 id="chat-dialog-title" className="text-lg md:text-xl font-semibold">AI客服</h3>
              <button
                onClick={closeChat}
                className="text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-300 rounded"
                aria-label="关闭AI客服"
                title="关闭"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex-1 p-4 md:p-6 overflow-y-auto" aria-live="polite">
              {chatSrc ? (
                <iframe
                  src={chatSrc}
                  title="AI客服对话"
                  aria-label="AI客服对话"
                  className="w-full h-full rounded"
                />
              ) : (
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-600 rounded-full flex items-center justify-center" aria-hidden="true">
                      <Bot className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    </div>
                    <div className="bg-gray-100 rounded-lg p-3 md:p-4 max-w-xs md:max-w-sm">
                      <p className="text-sm md:text-base">您好！我是悦心养老的AI客服，有什么可以帮助您的吗？</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="p-4 md:p-6 border-t">
              <div className="flex space-x-2 md:space-x-3">
                <input
                  ref={chatInputRef}
                  type="text"
                  placeholder="输入您的问题..."
                  className="flex-1 border rounded-lg px-3 py-2 md:px-4 md:py-3 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[44px] md:min-h-[48px] elderly-input"
                  aria-label="聊天输入框"
                />
                <button
                  className="bg-blue-600 text-white px-4 py-2 md:px-6 md:py-3 rounded-lg hover:bg-blue-700 transition-colors text-sm md:text-base elderly-button"
                  aria-label="发送消息"
                >
                  发送
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 悬浮按钮组 */}
      <div className="space-y-3 md:space-y-4">
        {/* 微信咨询 */}
        <button
          onClick={handleWechatClick}
          className="w-14 h-14 md:w-16 md:h-16 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 transition-all duration-200 flex items-center justify-center group relative focus:outline-none focus:ring-2 focus:ring-green-300 motion-reduce:animate-none"
          aria-label="打开微信二维码"
          title="微信咨询"
        >
          <MessageCircle className="w-7 h-7 md:w-8 md:h-8" />
          <span className="absolute right-16 md:right-20 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white text-sm md:text-base px-3 py-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            微信咨询
          </span>
        </button>

        {/* AI客服 */}
        <button
          onClick={handleChatClick}
          className="w-14 h-14 md:w-16 md:h-16 bg-blue-500 text-white rounded-full shadow-lg hover:bg-blue-600 transition-all duration-200 flex items-center justify-center group relative focus:outline-none focus:ring-2 focus:ring-blue-300 motion-reduce:animate-none"
          aria-label="打开AI客服"
          title="AI客服"
        >
          <Bot className="w-7 h-7 md:w-8 md:h-8" />
          <span className="absolute right-16 md:right-20 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white text-sm md:text-base px-3 py-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            AI客服
          </span>
        </button>

        {/* 电话咨询 */}
        <button
          onClick={handlePhoneClick}
          className="w-14 h-14 md:w-16 md:h-16 bg-orange-500 text-white rounded-full shadow-lg hover:bg-orange-600 transition-all duration-200 flex items-center justify-center group relative focus:outline-none focus:ring-2 focus:ring-orange-300 motion-reduce:animate-none"
          aria-label="拨打客服热线 400-123-4567"
          title="电话咨询"
        >
          <Phone className="w-7 h-7 md:w-8 md:h-8" />
          <span className="absolute right-16 md:right-20 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white text-sm md:text-base px-3 py-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            电话咨询
          </span>
        </button>

        {/* 返回顶部 */}
        {isVisible && (
          <button
            onClick={scrollToTop}
            className="w-14 h-14 md:w-16 md:h-16 bg-gray-600 text-white rounded-full shadow-lg hover:bg-gray-700 transition-all duration-200 flex items-center justify-center group relative animate-bounce focus:outline-none focus:ring-2 focus:ring-gray-300 motion-reduce:animate-none"
            aria-label="返回顶部"
            title="返回顶部"
          >
            <ArrowUp className="w-7 h-7 md:w-8 md:h-8" />
            <span className="absolute right-16 md:right-20 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white text-sm md:text-base px-3 py-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              返回顶部
            </span>
          </button>
        )}
      </div>
    </div>
  )
}

export default Sidebar