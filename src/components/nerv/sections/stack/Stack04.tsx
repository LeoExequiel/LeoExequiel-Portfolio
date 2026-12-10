import { COPY, type Lang } from '@/components/copy'
import { SectionHeading } from '@/components/nerv/sections'

import * as S from './style'

type Stack04Props = {
  lang: Lang
  setRef: (el: HTMLElement | null) => void
}

export function Stack04({ lang, setRef }: Stack04Props) {
  const c = COPY[lang]

  const stack = [
    {
      name: c.stackNames[0],
      code: '01',
      items: [
        { n: 'Website Layout Design', lv: 50 },
        { n: 'UI Design Concepts', lv: 50 },
        { n: 'Landing Page Design', lv: 50 },
        { n: 'Visual Design', lv: 50 },
      ],
    },
    {
      name: c.stackNames[1],
      code: '02',
      items: [
        { n: 'Threat Identification', lv: 50 },
        { n: 'Malware Awareness', lv: 50 },
        { n: 'XWorm Malware Analysis', lv: 60 },
        { n: 'Defensive Security', lv: 50 },
        { n: 'Threat Detection & Response', lv: 50 },
      ],
    },
    {
      name: c.stackNames[2],
      code: '03',
      items: [
        { n: 'Figma', lv: 65 },
        { n: 'Canva', lv: 65 },
      ],
    },
    {
      name: c.stackNames[3],
      code: '04',
      items: [
        { n: 'AI Assistant Feature Planning', lv: 55 },
        { n: 'Website Enhancement Planning', lv: 55 },
        { n: 'HR Recruitment & Onboarding System', lv: 55 },
        { n: 'Project Documentation', lv: 55 },
      ],
    },
  ]

  return (
    <S.Section data-screen-label="04 STACK" ref={setRef}>
      <SectionHeading num="04" title={c.h2stack} jp="装備一覧" />

      <S.Grid>
        {stack.map((grp) => (
          <S.Group key={grp.code}>
            <S.GroupHead>
              {grp.name}
              <S.GroupCode>{grp.code}</S.GroupCode>
            </S.GroupHead>
            <S.Items>
              {grp.items.map((it) => (
                <div key={it.n}>
                  <S.ItemHead>
                    <span>{it.n}</span>
                  </S.ItemHead>
                  <S.StackLine>
                    <S.StackLineColor lv={it.lv}></S.StackLineColor>
                  </S.StackLine>
                </div>
              ))}
            </S.Items>
          </S.Group>
        ))}
      </S.Grid>
    </S.Section>
  )
}
