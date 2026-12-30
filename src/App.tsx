import { useEffect, useRef, useState } from 'react'
import charactersData from '../public/data/characters.json'
import './App.css'

type Role = '탱커' | '근딜' | '원딜' | '서포터'

type Character = {
  name: string
  image: string
  '1차': Role
  '2차': Role | null
}

type Tier = '1차' | '2차'
type Assignment = { character: Character; tier: Tier }

type Player = {
  id: number
  name: string
  role: Role | ''
}

const characters = charactersData as Character[]
const roles: Role[] = ['탱커', '근딜', '원딜', '서포터']
const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
const initialPlayers = (): Player[] =>
  Array.from({ length: 5 }, (_, index) => ({
    id: index,
    name: `플레이어 ${index + 1}`,
    role: '',
  }))

function shuffled<T>(items: T[]) {
  const result = [...items]
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1))
    ;[result[index], result[target]] = [result[target], result[index]]
  }
  return result
}

function drawCharacters(players: Player[], banned: Set<string>): Assignment[] | null {
  const available = characters.filter((character) => !banned.has(character.name))
  const unassignedIndexes = players.flatMap((player, index) => (player.role ? [] : [index]))
  const tierPatterns = shuffled(
    Array.from({ length: 2 ** unassignedIndexes.length }, (_, patternIndex) =>
      unassignedIndexes.map((_, bitIndex) =>
        patternIndex & (1 << bitIndex) ? '2차' as Tier : '1차' as Tier,
      ),
    ),
  )

  for (const tierPattern of tierPatterns) {
    const unassignedTiers = new Map(unassignedIndexes.map((index, bitIndex) => [index, tierPattern[bitIndex]]))
    const domains: Assignment[][] = players.map((player, index) => {
      const preferredTier = player.role ? null : unassignedTiers.get(index) ?? '1차'
      return shuffled(
        available.flatMap((character) => {
          const matches: Assignment[] = []
          if ((!preferredTier || preferredTier === '1차') && (!player.role || character['1차'] === player.role)) {
            matches.push({ character, tier: '1차' })
          }
          if ((!preferredTier || preferredTier === '2차') && character['2차'] && (!player.role || character['2차'] === player.role)) {
            matches.push({ character, tier: '2차' })
          }
          return matches
        }),
      )
    })

    if (domains.some((domain) => domain.length === 0)) continue

    const order = players
      .map((_, index) => index)
      .sort((left, right) => domains[left].length - domains[right].length || Math.random() - 0.5)
    const assignments: (Assignment | undefined)[] = Array(players.length)
    const used = new Set<string>()

    function findMatch(depth: number): boolean {
      if (depth === order.length) return true
      const playerIndex = order[depth]
      for (const assignment of domains[playerIndex]) {
        if (used.has(assignment.character.name)) continue
        used.add(assignment.character.name)
        assignments[playerIndex] = assignment
        if (findMatch(depth + 1)) return true
        used.delete(assignment.character.name)
      }
      return false
    }

    if (findMatch(0)) return assignments as Assignment[]
  }

  return null
}

function App() {
  const [players, setPlayers] = useState<Player[]>(initialPlayers)
  const [banned, setBanned] = useState<Set<string>>(() => new Set())
  const [search, setSearch] = useState('')
  const [chosen, setChosen] = useState<Assignment[] | null>(null)
  const [reels, setReels] = useState<Character[]>(() => shuffled(characters).slice(0, 5))
  const [lockedCount, setLockedCount] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [notice, setNotice] = useState('이름과 역할을 정하고, 필요하면 밴을 선택하세요.')
  const [announcement, setAnnouncement] = useState('')
  const timers = useRef<number[]>([])
  const searchRef = useRef<HTMLInputElement>(null)

  useEffect(
    () => () => {
      timers.current.forEach(window.clearTimeout)
    },
    [],
  )

  useEffect(() => {
    if (!spinning) return
    const interval = window.setInterval(() => {
      setReels((current) =>
        current.map((character, index) =>
          index < lockedCount ? character : characters[Math.floor(Math.random() * characters.length)],
        ),
      )
    }, 63)
    return () => window.clearInterval(interval)
  }, [lockedCount, spinning])

  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener('keydown', focusSearch)
    return () => window.removeEventListener('keydown', focusSearch)
  }, [])

  const filteredCharacters = characters.filter((character) =>
    character.name.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase()),
  )

  function updatePlayer(index: number, update: Partial<Player>) {
    setPlayers((current) => current.map((player, playerIndex) => (playerIndex === index ? { ...player, ...update } : player)))
    setChosen(null)
    setLockedCount(0)
    setAnnouncement('')
  }

  function toggleBan(name: string) {
    const willBan = !banned.has(name)
    const nextBannedCount = banned.size + (willBan ? 1 : -1)
    setBanned((current) => {
      const next = new Set(current)
      if (next.has(name)) next.delete(name)
      else next.add(name)
      return next
    })
    setChosen(null)
    setLockedCount(0)
    setAnnouncement('')
    setNotice(
      characters.length - nextBannedCount < 5
        ? `사용 가능한 캐릭터가 다섯 명보다 적어요. 일부 밴을 해제해 주세요.`
        : willBan
          ? `${name}을 밴 목록에 추가했어요.`
          : `${name} 밴을 해제했어요.`,
    )
  }

  function startDraw() {
    timers.current.forEach(window.clearTimeout)
    timers.current = []
    const result = drawCharacters(players, banned)
    if (!result) {
      setChosen(null)
      setLockedCount(0)
      setSpinning(false)
      setAnnouncement('')
      setNotice('현재 역할과 밴 조합으로는 중복 없이 다섯 명을 배정할 수 없어요. 역할을 바꾸거나 밴을 해제해 주세요.')
      return
    }

    setChosen(result)
    setReels(shuffled(characters).slice(0, 5))
    setLockedCount(0)
    setSpinning(true)
    setNotice('다섯 슬롯이 출발했어요. 결과가 차례로 확정됩니다.')
    setAnnouncement('다섯 슬롯이 회전을 시작했습니다.')

    result.forEach((character, index) => {
      timers.current.push(
        window.setTimeout(() => {
          setLockedCount(index + 1)
          setAnnouncement(`${players[index].name}, ${character.character.name} 확정`)
        }, 1200 + index * 520),
      )
    })
    timers.current.push(
      window.setTimeout(() => {
        setSpinning(false)
        setNotice('배정 완료. 닉네임이나 역할을 바꾸면 새로 돌릴 수 있어요.')
        setAnnouncement('다섯 플레이어의 배정이 모두 완료됐습니다.')
      }, 1200 + result.length * 520 + 180),
    )
  }

  function clearSetup() {
    if (spinning) return
    setPlayers(initialPlayers())
    setBanned(new Set())
    setSearch('')
    setChosen(null)
    setLockedCount(0)
    setAnnouncement('')
    setNotice('설정을 초기화했어요. 이름과 역할을 다시 정해 주세요.')
  }

  return (
    <main className="match-app">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="예그린아 랜덤 매치 홈">
          <span className="brand-mark" aria-hidden="true"><span>CY</span></span>
          <span className="brand-copy"><strong>예그린아</strong><small>랜덤 매치</small></span>
        </a>
        <div className="topbar-right">
          <span className="live-indicator"><i /> 5인 매치</span>
        </div>
      </header>

      <div className="page-content" id="top">
        <section className="intro-row" aria-labelledby="page-title">
          <div className="intro-title-line">
            <div>
            <p className="section-label">랜덤 내전</p>
            <h1 id="page-title">자리를 정하고,<br className="mobile-break" /> 운명을 돌려요.</h1>
            </div>
            <button type="button" className="global-reset-button" onClick={clearSetup} disabled={spinning}>
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.2 7.4A6.1 6.1 0 1 1 3.9 11M4.2 7.4V3.8m0 3.6h3.6" /></svg>
              전체 초기화
            </button>
          </div>
        </section>

        <section className="setup-grid" aria-label="매치 설정">
          <section className="panel player-panel" aria-labelledby="players-heading">
            <div className="panel-heading">
              <div>
                <p className="section-label">라인업</p>
                <h2 id="players-heading">플레이어 설정</h2>
              </div>
              <span className="count-label">{players.length} PLAYERS</span>
            </div>
            <div className="player-list">
              {players.map((player, index) => (
                <div className="player-row" key={player.id} style={{ '--row-index': index } as React.CSSProperties}>
                  <span className="player-number">{String(index + 1).padStart(2, '0')}</span>
                  <label className="sr-only" htmlFor={`player-name-${index}`}>{`플레이어 ${index + 1} 닉네임`}</label>
                  <input
                    id={`player-name-${index}`}
                    className="name-input"
                    value={player.name}
                    maxLength={16}
                    disabled={spinning}
                    onChange={(event) => updatePlayer(index, { name: event.target.value })}
                    onBlur={() => {
                      if (!player.name.trim()) updatePlayer(index, { name: `플레이어 ${index + 1}` })
                    }}
                  />
                  <label className="sr-only" htmlFor={`player-role-${index}`}>{`플레이어 ${index + 1} 역할`}</label>
                  <select
                    id={`player-role-${index}`}
                    className="role-select"
                    value={player.role}
                    disabled={spinning}
                    onChange={(event) => updatePlayer(index, { role: event.target.value as Role | '' })}
                  >
                    <option value="">전체 역할</option>
                    {roles.map((role) => <option key={role} value={role}>{role}</option>)}
                  </select>
                  <span className={`role-dot ${player.role ? 'has-role' : ''}`} aria-hidden="true" />
                </div>
              ))}
            </div>
            <div className="role-note"><span className="role-note-dot" /> 역할을 비워두면 전체 캐릭터에서 뽑아요.</div>
          </section>

          <section className="panel ban-panel" aria-labelledby="ban-heading">
            <div className="panel-heading">
              <div>
                <p className="section-label">출전 제외</p>
                <h2 id="ban-heading">캐릭터 밴</h2>
              </div>
              <span className="ban-count"><b>{banned.size}</b> BANNED</span>
            </div>
            <label className="search-box">
              <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.7" cy="8.7" r="5.7" /><path d="m13 13 4 4" /></svg>
              <span className="sr-only">캐릭터 검색</span>
              <input ref={searchRef} value={search} onChange={(event) => setSearch(event.target.value)} placeholder="캐릭터 이름 검색" disabled={spinning} />
              <kbd>⌘ / Ctrl K</kbd>
            </label>
            <div className="ban-roster" role="group" aria-label="밴할 캐릭터 선택">
              {filteredCharacters.map((character) => {
                const isBanned = banned.has(character.name)
                return (
                  <button
                    type="button"
                    key={character.name}
                    className={`roster-item ${isBanned ? 'is-banned' : ''}`}
                    aria-pressed={isBanned}
                    title={`${character.name} ${isBanned ? '밴 해제' : '밴 추가'}`}
                    disabled={spinning}
                    onClick={() => toggleBan(character.name)}
                  >
                    <span className="roster-portrait"><img src={publicAsset(character.image)} alt="" loading="lazy" />{isBanned && <span className="ban-slash" />}</span>
                    <span>{character.name}</span>
                  </button>
                )
              })}
              {filteredCharacters.length === 0 && <p className="no-results">검색한 캐릭터가 없어요.</p>}
            </div>
            <div className="banned-summary" aria-live="polite">
              <span>밴 목록</span>
              {banned.size === 0 ? <em>없음</em> : (
                <div className="banned-chips">
                  {characters.filter((character) => banned.has(character.name)).map((character) => (
                    <button type="button" key={character.name} onClick={() => toggleBan(character.name)} disabled={spinning} aria-label={`${character.name} 밴 해제`}>
                      {character.name}<span aria-hidden="true">×</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </section>
        </section>

        <section className={`result-section ${spinning ? 'is-spinning' : ''}`} aria-labelledby="results-heading">
          <div className="result-heading-row">
            <div>
              <p className="section-label">랜덤 드래프트</p>
              <h2 id="results-heading">매칭 결과</h2>
            </div>
            <p className="result-caption"><span className="stage-dot" /> 중복 없이 다섯 명을 배정합니다</p>
          </div>

          <div className="reel-grid" aria-live="off">
            {players.map((player, index) => {
              const isLocked = Boolean(chosen && lockedCount > index)
              const displayCharacter = isLocked ? chosen?.[index].character : spinning ? reels[index] : null
              return (
                <article
                  className={`reel-card ${displayCharacter ? 'has-character' : ''} ${isLocked ? 'is-locked' : ''} ${spinning && !isLocked ? 'is-running' : ''}`}
                  key={player.id}
                  style={{ '--slot-index': index } as React.CSSProperties}
                  aria-label={`${player.name} 결과 슬롯${isLocked && displayCharacter ? `, ${displayCharacter.name} 확정` : ''}`}
                >
                  <div className="reel-topline"><span className="reel-player-name"><i>{String(index + 1).padStart(2, '0')}</i><span className="reel-player-name-text">{player.name}</span><small>{player.role || '전체 역할'}</small></span><span className={`slot-state ${isLocked ? 'state-locked' : ''}`}>{isLocked ? 'LOCKED' : spinning ? 'ROLLING' : 'READY'}</span></div>
                  <div className="reel-art">
                    <div className="stage-beam" />
                    {displayCharacter ? <img src={publicAsset(displayCharacter.image)} alt={isLocked ? displayCharacter.name : ''} className="character-art" /> : <div className="idle-silhouette" aria-hidden="true"><span>{String(index + 1).padStart(2, '0')}</span><small>AWAITING PICK</small></div>}
                    {isLocked && <span className="lock-flare" aria-hidden="true" />}
                    {!isLocked && !spinning && <span className="idle-orbit" aria-hidden="true" />}
                  </div>
                  <div className="reel-bottomline">
                    {isLocked && displayCharacter ? (
                      <div className="reel-character-label">
                        <strong>
                          {displayCharacter.name}{' '}
                          <small>
                            ({chosen?.[index].tier})
                          </small>
                        </strong>
                      </div>
                    ) : (
                      <strong>{player.name}</strong>
                    )}
                  </div>
                  <span className="slot-corner corner-a" aria-hidden="true" /><span className="slot-corner corner-b" aria-hidden="true" />
                </article>
              )
            })}
          </div>

          <div className="action-row">
            <p className={`status-message ${notice.includes('없어요') || notice.includes('배정할 수') ? 'is-warning' : ''}`} role="status">{notice}</p>
            <div className="action-buttons">
              <button type="button" className="draw-button" onClick={startDraw} disabled={spinning || characters.length - banned.size < 5}>
                <span className="draw-symbol" aria-hidden="true"><i /><i /><i /></span>
                {spinning ? '슬롯 진행 중' : chosen ? '다시 돌리기' : '배정 시작'}
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 10h12m-5-5 5 5-5 5" /></svg>
              </button>
            </div>
          </div>
          <span className="sr-only" aria-live="polite">{announcement}</span>
        </section>

        <footer className="page-footer"><span>CYBERS RANDOM MATCH</span><span>좋은 한 판, 좋은 조합.</span></footer>
      </div>
    </main>
  )
}

export default App
