function AuthLayout({ title, children }) {
  return (
    <div className="auth-layout">
      <div className="auth-layout__panel">
        <div className="auth-layout__intro">
          <span className="auth-layout__badge">AI Bookstore Entry</span>
          <span className="eyebrow">温馨书城入口</span>
          <h1>{title}</h1>
          <p>在一个更安静的入口里，进入管理员后台或用户书城，继续完成图书浏览、AI 问书与系统管理。</p>

          <div className="auth-layout__features">
            <article className="auth-feature">
              <strong>阅读发现</strong>
              <p>图书广场、专题推荐与个性化收藏，让找书过程更顺滑。</p>
            </article>
            <article className="auth-feature">
              <strong>AI 问书</strong>
              <p>通过自然语言输入你的学习目标，快速得到有解释力的推荐结果。</p>
            </article>
            <article className="auth-feature">
              <strong>双端分区</strong>
              <p>管理员与普通用户拥有清晰独立的工作流与体验边界。</p>
            </article>
          </div>
        </div>
        {children}
      </div>
    </div>
  )
}

export default AuthLayout
