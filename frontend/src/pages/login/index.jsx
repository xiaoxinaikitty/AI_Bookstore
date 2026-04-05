import { useState } from 'react'
import { BookOpen, ShieldCheck, Sparkles, UserRound } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Dialog from '@/components/ui/Dialog'
import useAuth from '@/hooks/useAuth'

function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [open, setOpen] = useState(false)
  const [role, setRole] = useState('admin')

  const roleContent = {
    admin: {
      title: '管理员登录',
      description: '进入 AI 书城后台，处理图书、用户、订单、运营与智能能力配置。',
      icon: ShieldCheck,
      directLabel: '直接进入管理员端',
      submitLabel: '登录管理后台',
    },
    user: {
      title: '用户登录',
      description: '进入温馨书城用户端，继续浏览图书、AI 问书、收藏与订单流程。',
      icon: UserRound,
      directLabel: '直接进入用户端',
      submitLabel: '进入我的书城',
    },
  }

  const currentRole = roleContent[role]
  const CurrentIcon = currentRole.icon

  return (
    <>
      <section className="login-card">
        <div className="login-card__head">
          <div className="login-card__role-mark">
            <span className="login-card__role-icon">
              <CurrentIcon size={18} />
            </span>
            <div>
              <h2>{currentRole.title}</h2>
              <p>{currentRole.description}</p>
            </div>
          </div>
        </div>

        <div className="login-form">
          <div className="role-switch">
            <button
              className={`role-switch__item${role === 'admin' ? ' is-active' : ''}`}
              type="button"
              onClick={() => setRole('admin')}
            >
              管理员登录
            </button>
            <button
              className={`role-switch__item${role === 'user' ? ' is-active' : ''}`}
              type="button"
              onClick={() => setRole('user')}
            >
              用户登录
            </button>
          </div>
          <label className="field">
            <span>{role === 'admin' ? '管理员账号' : '用户账号'}</span>
            <input
              type="text"
              defaultValue={role === 'admin' ? 'admin@aibookstore.local' : 'linshuyu@example.com'}
            />
          </label>
          <label className="field">
            <span>登录密码</span>
            <input type="password" defaultValue="Admin@2026" />
          </label>
          <label className="field">
            <span>环境</span>
            <select defaultValue="prod">
              <option value="prod">演示环境</option>
              <option value="staging">预发环境</option>
              <option value="dev">开发环境</option>
            </select>
          </label>

          <button
            className="button button--primary button--block"
            type="button"
            onClick={() => setOpen(true)}
          >
            {currentRole.submitLabel}
          </button>
        </div>

        <div className="login-highlights">
          <article className="login-highlight">
            <BookOpen size={18} />
            <div>
              <strong>精选书城浏览</strong>
              <p>温和配色、卡片化图书展示与更沉浸的阅读入口。</p>
            </div>
          </article>
          <article className="login-highlight">
            <Sparkles size={18} />
            <div>
              <strong>AI 智能荐书</strong>
              <p>围绕预算、方向与成长阶段生成更贴近需求的选书建议。</p>
            </div>
          </article>
        </div>

        <div className="login-card__foot">
          <span>
            {role === 'admin'
              ? '演示账号：admin / Admin@2026'
              : '演示账号：user / Admin@2026'}
          </span>
          <button
            className="button button--ghost"
            type="button"
            onClick={() => {
              login(role)
              navigate(role === 'admin' ? '/admin' : '/user')
            }}
          >
            {currentRole.directLabel}
          </button>
        </div>
      </section>

      <Dialog
        open={open}
        title="登录验证通过"
        description={`当前为演示环境，登录后将进入${role === 'admin' ? '管理员端' : '用户端'}。`}
        onClose={() => setOpen(false)}
        footer={
          <>
            <button className="button button--ghost" type="button" onClick={() => setOpen(false)}>
              取消
            </button>
            <button
              className="button button--primary"
              type="button"
              onClick={() => {
                login(role)
                navigate(role === 'admin' ? '/admin' : '/user')
              }}
            >
              进入系统
            </button>
          </>
        }
      >
        <p className="helper-text">
          {role === 'admin'
            ? '管理员身份将进入后台管理系统，拥有图书、用户、订单与运营配置权限。'
            : '普通用户身份将进入用户端页面，用于浏览图书、AI问书、订单与个人中心。'}
        </p>
      </Dialog>
    </>
  )
}

export default LoginPage
