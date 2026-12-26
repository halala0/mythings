import { buildIcsCalendar, triggerDownload } from '../backup'
import { NOTE_VISIBILITY_OPTIONS } from '../family'
import { REPEAT_OPTIONS, date, esc, getRepeatMeta, icon } from '../utils'

export function renderNotesPage(container, ctx) {
  const { state, indexes, noteQuery, noteOnlyTodo, onChangeQuery, onToggleTodoOnly, toast } = ctx
  const q = noteQuery.trim().toLowerCase()
  const filtered = [...state.notes]
    .filter(n => {
      if (noteOnlyTodo && n.done) return false
      if (!q) return true
      const linked = n.link ? indexes.itemsById.get(n.link) : null
      return [n.text, n.when || '', linked?.name || '', linked?.loc || '']
        .join(' ')
        .toLowerCase()
        .includes(q)
    })
    .sort((a, b) => Number(a.done) - Number(b.done) || (a.when || 'z').localeCompare(b.when || 'z'))

  const controls = `
    <div class="subbar notesBar">
      <div class="search slimSearch">${icon(4)}<input id="noteSearch" type="search" placeholder="搜索备忘或关联物品" value="${esc(noteQuery)}"></div>
      <button type="button" class="soft slim ${noteOnlyTodo ? 'on' : ''}" id="toggleTodoOnly">仅看待办</button>
      <button type="button" class="soft slim" id="exportNotesIcs">导出 .ics</button>
    </div>`

  const rows = filtered
    .map(n => {
      const rep = getRepeatMeta(n.repeat)
      const linked = n.link ? indexes.itemsById.get(n.link) : null
      const visBadge =
        n.visibility === 'family'
          ? '<em class="visBadge">👨‍👩‍👧 共享</em>'
          : n.visibility === 'member'
          ? `<em class="visBadge">👤 ${esc(n.visibleTo || '成员')}</em>`
          : ''
      return `<div class="entry">
        <button data-note="${n.id}">
          <span class="${n.done ? 'done' : ''}">${esc(n.text)}${
            rep.key !== 'none' ? `<em class="repeatBadge">🔁 ${rep.label}</em>` : ''
          }${visBadge}<small>${n.when ? esc(n.when.replace('T', ' ')) : ''}</small></span>
        </button>
        ${linked ? `<button data-show="${n.link}">${esc(linked.name)}</button>` : ''}
        <button class="soft" data-toggle="${n.id}">${n.done ? '撤销' : '完成'}</button>
      </div>`
    })
    .join('')

  container.innerHTML =
    controls + (rows || '<p class="hint">还没有匹配的备忘，点击「新建备忘」记录一件事</p>')

  const searchInput = container.querySelector('#noteSearch')
  searchInput.oninput = e => onChangeQuery(e.target.value)
  container.querySelector('#toggleTodoOnly').onclick = () => onToggleTodoOnly()
  container.querySelector('#exportNotesIcs').onclick = () => {
    const ics = buildIcsCalendar(state)
    triggerDownload(
      new Blob([ics], { type: 'text/calendar;charset=utf-8' }),
      `mythings-reminders-${date()}.ics`
    )
    toast('日历文件已导出')
  }
}

export function openNoteEditorModal(n = {}, ctx) {
  const { modal, state, openModal, onSaveNote, onDeleteNote } = ctx
  const currentRepeat = n.repeat || 'none'
  const currentVis = n.visibility || 'private'
  const members = state.family?.members || ['我', '家人']

  openModal(
    n.id ? '编辑备忘' : '新建备忘',
    `<form>
      <label>记得做什么<input name="task" required maxlength="160" value="${esc(n.text)}"></label>
      <div class="row">
        <label>计划时间<input type="datetime-local" name="when" value="${n.when || ''}"></label>
        <label>重复周期
          <select name="repeat">
            ${REPEAT_OPTIONS.map(
              r => `<option value="${r.key}" ${currentRepeat === r.key ? 'selected' : ''}>${r.label}</option>`
            ).join('')}
          </select>
        </label>
      </div>
      <div class="row">
        <label>隐私权限（家庭共享隔离）
          <select name="visibility">
            ${NOTE_VISIBILITY_OPTIONS.map(
              v => `<option value="${v.key}" ${currentVis === v.key ? 'selected' : ''}>${v.label}</option>`
            ).join('')}
          </select>
        </label>
        <label id="visibleToWrap" ${currentVis === 'member' ? '' : 'hidden'}>指定可见成员
          <select name="visibleTo">
            ${members
              .map(
                m =>
                  `<option value="${esc(m)}" ${(n.visibleTo || members[0]) === m ? 'selected' : ''}>${esc(m)}</option>`
              )
              .join('')}
          </select>
        </label>
      </div>
      <label>关联物品
        <select name="link">
          <option value="0">不关联</option>
          ${state.items
            .map(
              a =>
                `<option value="${a.id}" ${a.id === n.link ? 'selected' : ''}>${esc(a.name)} · ${esc(a.loc)}</option>`
            )
            .join('')}
        </select>
      </label>
      <button class="primary wide" type="submit">保存备忘</button>
    </form>
    ${n.id ? '<button class="wide danger" id="del">删除备忘</button>' : ''}`
  )

  const form = modal.querySelector('form')
  form.visibility.onchange = () => {
    modal.querySelector('#visibleToWrap').hidden = form.visibility.value !== 'member'
  }

  if (n.id) {
    modal.querySelector('#del').onclick = () => onDeleteNote(n)
  }

  form.onsubmit = e => {
    e.preventDefault()
    const text = form.task.value.trim()
    if (!text) return
    const vis = form.visibility?.value || 'private'
    const entry = {
      id: n.id || Date.now() + Math.floor(Math.random() * 1000),
      uid: n.uid || `note-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
      updatedAt: new Date().toISOString(),
      text,
      when: form.when.value,
      repeat: form.repeat.value || 'none',
      visibility: vis,
      visibleTo: vis === 'member' ? form.visibleTo?.value || '' : '',
      link: Number(form.link.value),
      done: Boolean(n.done)
    }
    onSaveNote(entry)
  }
}
