import { useMemo, useState } from 'react'
import Dialog from '@/components/ui/Dialog'
import PageHeader from '@/components/ui/PageHeader'
import SectionCard from '@/components/ui/SectionCard'
import { aiQuestions, aiResults } from '@/data/user'

function UserAIPage() {
  const [question, setQuestion] = useState(aiQuestions[0])
  const [open, setOpen] = useState(false)

  const result = useMemo(
    () => aiResults.find((item) => item.question === question) ?? aiResults[0],
    [question],
  )

  return (
    <>
      <div className="page-stack">
        <PageHeader
          title="AI 问书"
          description="像和书店导购对话一样，输入阅读目标、预算或学习阶段，得到更有解释力的选书建议。"
          actions={
            <button className="button button--primary" type="button" onClick={() => setOpen(true)}>
              生成推荐
            </button>
          }
        />

        <div className="assistant-layout">
          <SectionCard title="灵感问题">
            <div className="prompt-list">
              {aiQuestions.map((item) => (
                <button key={item} className="prompt-card" type="button" onClick={() => setQuestion(item)}>
                  <strong>{item}</strong>
                  <span>点击后直接写入问书输入框</span>
                </button>
              ))}
            </div>
          </SectionCard>

          <div className="page-stack">
            <SectionCard title="问书输入区">
              <label className="field">
                <span>你的阅读目标</span>
                <textarea rows="5" value={question} onChange={(event) => setQuestion(event.target.value)} />
              </label>
            </SectionCard>

            <SectionCard title="即时推荐结果">
              <div className="ai-answer-card">
                <div className="ai-answer-card__label">
                  <span className="chip">AI 回答</span>
                </div>
                <p>{result.answer}</p>
                <div className="chip-group">
                  {result.picks.map((pick) => (
                    <span key={pick} className="chip">
                      {pick}
                    </span>
                  ))}
                </div>
              </div>
            </SectionCard>
          </div>
        </div>
      </div>

      <Dialog
        open={open}
        title="AI 推荐已生成"
        description="已根据你的阅读目标生成推荐结果，可继续追问或前往图书详情页。"
        onClose={() => setOpen(false)}
        footer={
          <button className="button button--primary" type="button" onClick={() => setOpen(false)}>
            我知道了
          </button>
        }
      >
        <p className="helper-text">{result.answer}</p>
      </Dialog>
    </>
  )
}

export default UserAIPage
