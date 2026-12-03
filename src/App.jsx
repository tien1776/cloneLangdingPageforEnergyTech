import { useEffect, useRef, useState } from 'react'
import { estimateCae } from './lib/estimate.js'

const numberVi = new Intl.NumberFormat('vi-VN')

const NAV_LINKS = [
  { href: '#tam-nhin', label: 'Tầm nhìn' },
  { href: '#mang-kinh-doanh', label: 'Mảng kinh doanh' },
  { href: '#co-che', label: 'Cơ chế CAE' },
  { href: '#mo-phong', label: 'Mô phỏng' },
  { href: '#cau-chuyen', label: 'Câu chuyện' },
]

const CONTACT_MAIL =
  'mailto:info@certexinnova.com?subject=Yeu%20cau%20danh%20gia%20nang%20luong'

const ARROW_PATH = 'M7 17 17 7M9 7h8v8'
const STAR_PATH =
  'M12 2.6l2.75 5.94 6.5.57-4.93 4.27 1.47 6.36L12 16.55l-5.79 3.19 1.47-6.36L2.75 9.11l6.5-.57L12 2.6z'

function ArrowUpRight({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={ARROW_PATH} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ArrowRight({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 12h16M14 6l6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CheckIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m5 12.5 4.2 4.2L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function BoltIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M13 2 4.5 13.5H11l-1 8.5 8.5-12H12l1-8Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}

function Logo({ onDark = false }) {
  return (
    <a className={`brand${onDark ? ' brand--dark' : ''}`} href="#top" aria-label="certexinnova — về đầu trang">
      <span className="brand__mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none">
          <path d="M9.5 9.5 22.5 22.5M22.5 9.5 9.5 22.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </span>
      <span className="brand__word" translate="no">
        certex<span>innova</span>
      </span>
    </a>
  )
}

function Stars() {
  return (
    <span className="stars" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d={STAR_PATH} />
        </svg>
      ))}
    </span>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  const toggleRef = useRef(null)

  const closeMenu = () => {
    setOpen(false)
    toggleRef.current?.focus()
  }

  useEffect(() => {
    if (!open) return
    const menu = menuRef.current
    menu?.querySelector('a')?.focus()
    const onKey = (event) => {
      if (event.key === 'Escape') closeMenu()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="site-header">
      <div className="announce">
        <div className="container announce__inner">
          <a className="announce__link" href="#co-che">
            <span className="announce__dot" aria-hidden="true" />
            Chuẩn CAE TRA020 mới đã có hiệu lực — xem cơ chế
            <ArrowRight size={13} />
          </a>
          <span className="announce__meta">Một nền tảng · Ba mảng kinh doanh</span>
        </div>
      </div>

      <div className="nav">
        <div className="container nav__inner">
          <Logo />

          <nav className="nav__links" aria-label="Điều hướng chính">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            <a className="btn btn--primary btn--sm nav__cta" href="#lien-he">
              Yêu cầu đánh giá
            </a>
            <button
              type="button"
              ref={toggleRef}
              className="nav__toggle"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Đóng menu' : 'Mở menu'}
              onClick={() => (open ? closeMenu() : setOpen(true))}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        {open && (
          <nav className="mobile-nav" id="mobile-nav" ref={menuRef} aria-label="Điều hướng di động">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
            <a className="btn btn--primary" href="#lien-he" onClick={() => setOpen(false)}>
              Yêu cầu đánh giá
              <ArrowUpRight />
            </a>
            <a className="mobile-nav__mail" href={CONTACT_MAIL}>
              info@certexinnova.com
            </a>
          </nav>
        )}
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true">
        <img
          src="/hero-fleet.webp"
          width="1400"
          height="928"
          alt=""
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero__tint" />
        <div className="hero__dots" />
        <div className="hero__scene-meta">
          <span>
            <i /> Dữ liệu đội xe trực tiếp
          </span>
          <span>XFLEET / 2026</span>
        </div>
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            Xfleet · Vận tải &amp; logistics
          </span>

          <h1 className="hero__h1">
            <span>Hạ tầng dữ liệu</span>
            <span>phía sau hiệu quả</span>
            <span className="hero__accent">năng lượng.</span>
          </h1>

          <p className="hero__lede">
            Certex Innova biến dữ liệu vận hành của đội xe, nhà máy và tòa nhà thành chứng nhận tiết
            kiệm năng lượng có thể xác thực — và thành doanh thu thật.
          </p>

          <div className="hero__regulation">
            <p>Quy định mới: báo cáo năng lượng đang trở thành điều kiện bắt buộc để trúng thầu B2B.</p>
            <a href="#co-che">
              Xem cơ chế
              <ArrowRight size={14} />
            </a>
          </div>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#lien-he">
              Yêu cầu đánh giá
              <ArrowUpRight />
            </a>
            <a className="btn btn--ghost" href="#tam-nhin">
              Khám phá nền tảng
            </a>
          </div>

          <div className="hero__proof">
            <Stars />
            <p>
              <strong>{numberVi.format(4.9)}/5</strong> từ 120+ đánh giá
            </p>
          </div>
        </div>

        <div className="hero__cards">
          <div className="stat-card">
            <span className="stat-card__icon">
              <BoltIcon />
            </span>
            <div>
              <strong>
                1,2M+ <small>MWh</small>
              </strong>
              <span>đã được chứng nhận</span>
            </div>
          </div>

          <div className="stat-card">
            <span className="stat-card__icon">
              <CheckIcon />
            </span>
            <div>
              <strong>100%</strong>
              <span>thẩm định độc lập ENAC</span>
            </div>
          </div>

          <div className="fleet-panel">
            <div className="fleet-panel__head">
              <span className="live">
                <i aria-hidden="true" />
                Đội xe đang hoạt động
              </span>
              <span className="mono-label">XFLEET · LIVE</span>
            </div>

            <div className="fleet-panel__rows">
              <div className="fleet-row">
                <span className="fleet-row__dot" aria-hidden="true" />
                <div>
                  <b>B-4821</b>
                  <span>Madrid → Barcelona</span>
                </div>
                <em>−18,4%</em>
              </div>
              <div className="fleet-row">
                <span className="fleet-row__dot" aria-hidden="true" />
                <div>
                  <b>B-1937</b>
                  <span>Valencia → Lyon</span>
                </div>
                <em>−12,1%</em>
              </div>
            </div>

            <div className="fleet-panel__chart">
              <span>Nhiên liệu tiết kiệm · 30 ngày</span>
              <svg viewBox="0 0 96 30" fill="none" aria-hidden="true">
                <path
                  d="M1 26C12 26 16 18 25 19s12 5 20-3 15-8 23-4 14-6 27-8"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="container hero__logos">
        <p className="hero__logos-label">Đồng hành cùng các đội xe và doanh nghiệp công nghiệp</p>
        <ul className="logo-list" translate="no">
          <li className="logo logo--volvo">VOLVO</li>
          <li className="logo logo--mercedes">Mercedes-Benz</li>
          <li className="logo logo--savills">SAVILLS</li>
          <li className="logo logo--webfleet">webfleet</li>
          <li className="logo logo--transics">TRANSICS</li>
          <li className="logo logo--movildata">movildata</li>
        </ul>
      </div>
    </section>
  )
}

function Vision() {
  return (
    <section className="section vision" id="tam-nhin">
      <div className="container">
        <div className="vision__grid">
          <div data-reveal>
            <span className="tag">
              <span>01</span> Tầm nhìn
            </span>
            <h2>Chúng tôi không ước tính khoản tiết kiệm. Chúng tôi chứng nhận nó.</h2>
          </div>
          <div className="vision__body" data-reveal style={{ '--reveal-delay': '100ms' }}>
            <p>
              Certex Innova là công ty công nghệ tuân thủ trong hiệu quả năng lượng và giảm phát thải
              doanh nghiệp. Một nền tảng, ba mảng kinh doanh: biến dữ liệu vận hành thật thành doanh thu
              và hồ sơ carbon/ESG có thể kiểm toán.
            </p>
            <a
              className="text-link"
              href="https://certexinnova.com/en/transparencia"
              target="_blank"
              rel="noopener noreferrer"
            >
              Về Certex Innova
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="stats" data-reveal>
          <div className="stat">
            <strong>1,2M+</strong>
            <span>MWh đã được chứng nhận</span>
          </div>
          <div className="stat">
            <strong>{numberVi.format(110000)}</strong>
            <span>khách hàng doanh nghiệp</span>
          </div>
          <div className="stat">
            <strong>100%</strong>
            <span>thẩm định độc lập đạt ENAC</span>
          </div>
          <div className="stat">
            <strong>1,2M+</strong>
            <span>tấn CO₂e được quản lý</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Divisions() {
  return (
    <section className="section divisions" id="mang-kinh-doanh">
      <div className="container">
        <div className="section-head">
          <div data-reveal>
            <span className="tag">
              <span>02</span> Mảng kinh doanh
            </span>
            <h2>Cùng một động cơ tuân thủ. Ba lĩnh vực.</h2>
          </div>
          <p data-reveal style={{ '--reveal-delay': '90ms' }}>
            Mỗi mảng có dữ liệu, quy trình và người dùng riêng — nhưng cùng chạy trên một lớp dữ liệu
            và một chuẩn chứng nhận.
          </p>
        </div>

        <div className="divisions__grid">
          <article className="division division--fleet" data-reveal>
            <div className="division__head">
              <span className="division__num">01</span>
              <span className="division__kicker">Mảng khởi nguồn</span>
            </div>

            <h3 translate="no">Xfleet</h3>
            <p className="division__sub">Vận tải &amp; logistics</p>
            <p className="division__desc">
              Quản lý trọn vòng đời hồ sơ CAE cho đội xe: kết nối telematics, đo mức tiêu thụ và tự
              động hóa bằng chứng chứng nhận.
            </p>

            <ul className="tags" translate="no">
              <li>Telematics</li>
              <li>CAE TRA020</li>
              <li>Dấu chân carbon</li>
            </ul>

            <a
              className="text-link division__link"
              href="https://certexinnova.com/en/transporte"
              target="_blank"
              rel="noopener noreferrer"
            >
              Tìm hiểu Xfleet
              <ArrowUpRight size={14} />
            </a>

            <div className="division__mini">
              <div className="mini mini--fleet">
                <div className="mini__head">
                  <span>Đội xe đang chứng nhận</span>
                  <em>42 xe</em>
                </div>
                <div className="mini__row">
                  <span className="mini__dot" />
                  <b>B-4821</b>
                  <span>1.284 km</span>
                  <em>−18,4%</em>
                </div>
                <div className="mini__row">
                  <span className="mini__dot" />
                  <b>B-1937</b>
                  <span>968 km</span>
                  <em>−12,1%</em>
                </div>
              </div>
            </div>
          </article>

          <article className="division division--industry" data-reveal style={{ '--reveal-delay': '90ms' }}>
            <div className="division__head">
              <span className="division__num">02</span>
              <span className="division__kicker">Công nghiệp</span>
            </div>

            <h3 translate="no">Xindustry</h3>
            <p className="division__sub">Nhà máy &amp; cơ sở</p>
            <p className="division__desc">
              Kết nối dữ liệu điện, nhiệt và vận hành để xác định cơ hội tiết kiệm, chuẩn bị hồ sơ CAE
              và báo cáo CSRD/ESG.
            </p>

            <ul className="tags" translate="no">
              <li>Kiểm toán năng lượng</li>
              <li>CSRD</li>
              <li>ESG</li>
            </ul>

            <a
              className="text-link division__link"
              href="https://certexinnova.com/en/xindustry"
              target="_blank"
              rel="noopener noreferrer"
            >
              Tìm hiểu Xindustry
              <ArrowUpRight size={14} />
            </a>

            <div className="division__mini">
              <div className="mini mini--industry">
                <div className="mini__head">
                  <span>MWh tiết kiệm / tháng</span>
                  <em>−31%</em>
                </div>
                <div className="bars" aria-hidden="true">
                  <i style={{ height: '36%' }} />
                  <i style={{ height: '52%' }} />
                  <i style={{ height: '44%' }} />
                  <i style={{ height: '68%' }} />
                  <i style={{ height: '58%' }} />
                  <i style={{ height: '82%' }} />
                  <i style={{ height: '72%' }} />
                </div>
                <div className="mini__foot">
                  <span>Q1</span>
                  <span>Q2</span>
                  <span>Q3</span>
                  <span>Q4</span>
                </div>
              </div>
            </div>
          </article>

          <article className="division division--data" data-reveal style={{ '--reveal-delay': '180ms' }}>
            <div className="division__head">
              <span className="division__num">03</span>
              <span className="division__kicker">Hạ tầng</span>
            </div>

            <h3 translate="no">Xdata</h3>
            <p className="division__sub">Lớp dữ liệu dùng chung</p>
            <p className="division__desc">
              Kết nối Webfleet, Transics, đồng hồ đo và hệ thống vận hành; chuẩn hóa dữ liệu, tính toán
              mức tiết kiệm và lưu vết phục vụ thẩm định.
            </p>

            <ul className="tags" translate="no">
              <li>API</li>
              <li>Data layer</li>
              <li>Audit trail</li>
            </ul>

            <a
              className="text-link division__link"
              href="https://certexinnova.com/en/xdata"
              target="_blank"
              rel="noopener noreferrer"
            >
              Tìm hiểu Xdata
              <ArrowUpRight size={14} />
            </a>

            <div className="division__mini">
              <div className="mini mini--data">
                <div className="data-flow" translate="no">
                  <span>Webfleet</span>
                  <i aria-hidden="true">+</i>
                  <span>Transics</span>
                  <i aria-hidden="true">→</i>
                  <span className="data-flow__core">Xdata</span>
                </div>
                <div className="mini__foot">
                  <span>1 lớp dữ liệu</span>
                  <span>Audit trail</span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

function Mechanism() {
  return (
    <section className="section mechanism" id="co-che">
      <div className="container">
        <div className="mechanism__intro">
          <div data-reveal>
            <span className="tag">
              <span>03</span> Cơ chế CAE
            </span>
            <h2>Ai trả tiền cho khoản tiết kiệm mà bạn đã tạo ra?</h2>
          </div>

          <div className="mechanism__side" data-reveal style={{ '--reveal-delay': '100ms' }}>
            <p>
              Đây không phải trợ cấp. Khoản tiết kiệm đã được xác thực trở thành chứng chỉ năng lượng,
              và các nhà bán lẻ năng lượng có nghĩa vụ pháp lý phải mua chúng theo cơ chế CAE.
            </p>
            <ul className="chips" translate="no" aria-label="Các khuôn khổ tuân thủ">
              <li>ISO 14083</li>
              <li>CSRD</li>
              <li>CAE</li>
              <li>ENAC</li>
            </ul>
          </div>
        </div>

        <ol className="steps">
          <li className="step" data-reveal>
            <span className="step__num">01</span>
            <h3>Dữ liệu của bạn</h3>
            <p>Vận hành tạo ra khoản tiết kiệm năng lượng có thể đo từ dữ liệu bạn đã thu thập.</p>
          </li>
          <li className="step" data-reveal style={{ '--reveal-delay': '90ms' }}>
            <span className="step__num">02</span>
            <h3>Chứng nhận độc lập</h3>
            <p>Tổ chức đạt chuẩn ENAC xác thực khoản tiết kiệm và phát hành chứng chỉ.</p>
          </li>
          <li className="step" data-reveal style={{ '--reveal-delay': '180ms' }}>
            <span className="step__num">03</span>
            <h3>Bên có nghĩa vụ mua</h3>
            <p>Nhà bán lẻ năng lượng buộc phải chứng minh tiết kiệm và mua chứng chỉ của bạn.</p>
          </li>
        </ol>

        <div className="mechanism__cta" data-reveal>
          <a className="text-link text-link--light" href="#mo-phong">
            Tính giá trị đội xe của bạn
            <ArrowRight size={15} />
          </a>
          <span>Tham chiếu CAE TRA020 và ISO 14083.</span>
        </div>
      </div>
    </section>
  )
}

function readSimFromUrl() {
  const params = new URLSearchParams(window.location.search)
  const read = (key, fallback, min, max) => {
    if (!params.has(key)) return fallback
    const value = Number(params.get(key))
    if (!Number.isFinite(value)) return fallback
    return Math.min(Math.max(value, min), max)
  }
  return {
    vehicles: read('xe', 10, 0, 500),
    km: read('km', 120000, 0, 1000000),
    share: read('quoc-noi', 40, 0, 100),
  }
}

function Simulator() {
  const [initial] = useState(readSimFromUrl)
  const [vehicles, setVehicles] = useState(initial.vehicles)
  const [km, setKm] = useState(initial.km)
  const [share, setShare] = useState(initial.share)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    params.set('xe', vehicles)
    params.set('km', km)
    params.set('quoc-noi', share)
    window.history.replaceState(
      null,
      '',
      `${window.location.pathname}?${params}${window.location.hash}`,
    )
  }, [vehicles, km, share])

  const estimated = estimateCae({ vehicles, kmPerYear: km, nationalShare: share })

  return (
    <section className="section sim" id="mo-phong">
      <div className="container sim__grid">
        <div className="sim__copy" data-reveal>
          <span className="tag">
            <span>04</span> Mô phỏng đội xe
          </span>
          <h2>Đội xe của bạn đang bỏ quên bao nhiêu tiền trên đường?</h2>
          <p>
            Ước tính nhanh giá trị CAE từ số đầu kéo, số km mỗi năm và tỷ lệ km quốc nội. Kết quả hiển
            thị ngay, không cần để lại email.
          </p>

          <div className="sim__stat">
            <strong>{numberVi.format(1682)} €</strong>
            <span>giá trị CAE trung bình mỗi đầu kéo theo TRA020</span>
          </div>
          <p className="sim__note">Theo dữ liệu khách hàng vận tải của Certex Innova.</p>
        </div>

        <div className="sim-card" data-reveal style={{ '--reveal-delay': '100ms' }}>
          <div className="sim-card__head">
            <div>
              <span className="mono-label">Ước tính nhanh</span>
              <h3>Giá trị đội xe của bạn</h3>
            </div>
            <span className="sim-card__badge" translate="no">TRA020</span>
          </div>

          <div className="fields">
            <label className="field">
              <span className="field__label">Số đầu kéo / xe tải hạng nặng</span>
              <span className="field__control">
                <input
                  type="number"
                  name="vehicles"
                  autoComplete="off"
                  min="0"
                  max="500"
                  step="1"
                  inputMode="numeric"
                  value={vehicles}
                  onFocus={(event) => event.target.select()}
                  onChange={(event) =>
                    setVehicles(Math.min(Math.max(Number(event.target.value) || 0, 0), 500))
                  }
                />
                <span className="field__unit">xe</span>
              </span>
            </label>

            <label className="field">
              <span className="field__label">Số km trung bình mỗi xe / năm</span>
              <span className="field__control">
                <input
                  type="number"
                  name="km-per-year"
                  autoComplete="off"
                  min="0"
                  max="1000000"
                  step="5000"
                  inputMode="numeric"
                  value={km}
                  onFocus={(event) => event.target.select()}
                  onChange={(event) =>
                    setKm(Math.min(Math.max(Number(event.target.value) || 0, 0), 1000000))
                  }
                />
                <span className="field__unit">km/năm</span>
              </span>
            </label>

            <div className="field field--full">
              <div className="field__row">
                <label htmlFor="national-share">Tỷ lệ km quốc nội</label>
                <output htmlFor="national-share">{share}%</output>
              </div>
              <input
                id="national-share"
                name="national-share"
                autoComplete="off"
                className="range"
                type="range"
                min="0"
                max="100"
                step="5"
                value={share}
                style={{ '--fill': `${share}%` }}
                onChange={(event) => setShare(Number(event.target.value))}
              />
              <p className="field__hint">Chỉ km quốc nội được tính cho CAE TRA020.</p>
            </div>
          </div>

          <div className="sim-result" aria-live="polite">
            <div className="sim-result__label">
              Giá trị CAE ước tính <span>/ năm</span>
            </div>
            <div className="sim-result__value">
              {numberVi.format(estimated)} <span>€</span>
            </div>
            <p className="sim-result__calc">
              {numberVi.format(vehicles)} xe × {numberVi.format(1682)} € × {share}% km quốc nội
            </p>
          </div>

          <a className="btn btn--primary btn--block sim-card__cta" href="#lien-he">
            Nhận báo cáo chi tiết
            <ArrowRight />
          </a>
          <p className="sim-card__fine">
            Con số chỉ mang tính tham khảo. Giá trị CAE biến động theo thị trường và kết quả thẩm định.
          </p>
        </div>
      </div>
    </section>
  )
}

function Testimonial() {
  return (
    <section className="section testimonial" id="danh-gia">
      <div className="container testimonial__grid">
        <div data-reveal>
          <span className="tag">
            <span>05</span> Khách hàng
          </span>
          <blockquote className="quote">
            <span className="quote__mark" aria-hidden="true">
              “
            </span>
            <p>
              Làm việc với họ rất dễ dàng. Các dự án đã thành hiện thực, kỳ vọng được đáp ứng và họ còn
              chủ động đề xuất tối ưu. Không nghi ngờ gì, họ là những người đồng hành cho tương lai.
            </p>
            <footer className="quote__author">
              <span className="avatar" aria-hidden="true">
                JU
              </span>
              <div>
                <strong>José Uruburu</strong>
                <span>Giám đốc Kỹ thuật · A3E</span>
              </div>
              <span className="quote__logo">A3E</span>
            </footer>
          </blockquote>
          <p className="testimonial__body">
            Hiệp hội Doanh nghiệp Dịch vụ Năng lượng Tây Ban Nha — đối tác thẩm định và kết nối của
            Certex Innova trong hệ sinh thái hiệu quả năng lượng.
          </p>
        </div>

        <aside className="testimonial__card" data-reveal style={{ '--reveal-delay': '100ms' }}>
          <div className="metric">
            <strong>{numberVi.format(1500)}+</strong>
            <span>tấn CO₂e được quản lý mỗi năm</span>
          </div>
          <div className="metric">
            <strong>100%</strong>
            <span>hồ sơ có thể kiểm toán</span>
          </div>
          <div className="metric">
            <strong>{numberVi.format(4.9)}/5</strong>
            <span>điểm hài lòng từ khách hàng</span>
          </div>
        </aside>
      </div>
    </section>
  )
}

function CaseStudy() {
  return (
    <section className="section case" id="cau-chuyen">
      <div className="container case__grid">
        <div data-reveal>
          <span className="tag">
            <span>06</span> Câu chuyện thành công
          </span>
          <h2>Từ dữ liệu Webfleet đến {numberVi.format(16500)} € đã nhận.</h2>
          <p className="case__lede">
            Transfarm đã chứng nhận mức tiết kiệm nhiên liệu của đội xe cùng Webfleet. Certex Innova
            phụ trách toàn bộ hồ sơ hành chính để khoản tiết kiệm trở thành doanh thu.
          </p>
          <a
            className="text-link"
            href="https://elmercantil.com/2026/04/14/transfarm-monetiza-la-eficiencia-energetica-de-sus-vehiculos-de-la-mano-de-webfleet/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Đọc câu chuyện trên El Mercantil
            <ArrowUpRight size={15} />
          </a>

          <div className="case__facts">
            <div>
              <strong>Webfleet</strong>
              <span>Dữ liệu telematics</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>hồ sơ do Certex xử lý</span>
            </div>
          </div>
        </div>

        <div className="case__card" data-reveal style={{ '--reveal-delay': '100ms' }}>
          <div className="case__top">
            <span translate="no">WEBFLEET × CERTEX INNOVA</span>
            <span className="verified">
              <CheckIcon size={12} />
              Đã xác thực
            </span>
          </div>
          <div className="case__value">{numberVi.format(16500)} €</div>
          <div className="case__value-label">giá trị CAE đã nhận</div>
          <blockquote className="case__quote">
            “Một bên thứ ba — trong trường hợp của chúng tôi là Certex Innova — đã phụ trách toàn bộ
            quy trình hành chính.”
          </blockquote>
          <p className="case__attr">Đội xe Transfarm · Câu chuyện cùng Webfleet</p>
          <div className="case__rings" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="section contact" id="lien-he">
      <div className="container">
        <div className="contact__card" data-reveal>
          <svg className="contact__mark" viewBox="0 0 400 400" fill="none" aria-hidden="true">
            <path d="M80 80 320 320M320 80 80 320" stroke="currentColor" strokeWidth="2" />
          </svg>

          <div className="contact__grid">
            <div>
              <span className="tag tag--light">
                <span>07</span> Liên hệ
              </span>
              <h2>Vận hành của bạn có thể chứng nhận bao nhiêu GWh?</h2>
              <p>
                Cho chúng tôi biết bạn đang quản lý bao nhiêu xe hoặc cơ sở. Chúng tôi sẽ rà soát nguồn
                dữ liệu, cơ hội tiết kiệm và lộ trình chứng nhận phù hợp.
              </p>
              <div className="contact__actions">
                <a className="btn btn--on-dark" href={CONTACT_MAIL}>
                  Đặt lịch tư vấn
                  <ArrowUpRight />
                </a>
                <a className="btn btn--ghost-dark" href="mailto:info@certexinnova.com">
                  info@certexinnova.com
                </a>
              </div>
            </div>

            <div className="contact-panel">
              <div className="contact-row">
                <span>Văn phòng</span>
                <strong>Sant Cugat del Vallès, Barcelona</strong>
              </div>
              <div className="contact-row">
                <span>Phản hồi</span>
                <strong>Trong vòng 1 ngày làm việc</strong>
              </div>
              <div className="contact-row">
                <span>Mảng quan tâm</span>
                <strong className="contact-row__chips" translate="no">
                  <span>Xfleet</span>
                  <span>Xindustry</span>
                  <span>Xdata</span>
                </strong>
              </div>
              <p className="contact-panel__note">
                Trao đổi dưới NDA khi cần. Chúng tôi không chia sẻ dữ liệu vận hành của bạn.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Logo onDark />
            <p>
              Hạ tầng dữ liệu cho hiệu quả năng lượng, chứng nhận CAE và tuân thủ carbon/ESG.
            </p>
            <a href={CONTACT_MAIL}>info@certexinnova.com</a>
          </div>

          <div>
            <h3>Mảng kinh doanh</h3>
            <ul>
              <li>
                <a href="#mang-kinh-doanh">Xfleet</a>
              </li>
              <li>
                <a href="#mang-kinh-doanh">Xindustry</a>
              </li>
              <li>
                <a href="#mang-kinh-doanh">Xdata</a>
              </li>
            </ul>
          </div>

          <div>
            <h3>Dịch vụ</h3>
            <ul>
              <li>
                <a
                  href="https://certexinnova.com/en/landing-cae"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chứng chỉ CAE
                </a>
              </li>
              <li>
                <a href="#co-che">Dấu chân carbon &amp; ESG</a>
              </li>
              <li>
                <a href="#mang-kinh-doanh">Kỹ thuật năng lượng</a>
              </li>
            </ul>
          </div>

          <div>
            <h3>Công ty</h3>
            <ul>
              <li>
                <a
                  href="https://certexinnova.com/en/transparencia"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Về Certex
                </a>
              </li>
              <li>
                <a href="#lien-he">Yêu cầu demo</a>
              </li>
              <li>
                <a
                  href="https://certexinnova.com/en/blog"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Bài viết
                </a>
              </li>
              <li>
                <a
                  href="https://certexinnova.com/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Quyền riêng tư
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Certex Innova, S.L. Mọi quyền được bảo lưu.</span>
          <span>
            Thiết kế tham khảo:{' '}
            <a
              href="https://dribbble.com/shots/27942330-Certex-Innova-Web-Design-Landing-Page-for-Energy-Tech"
              target="_blank"
              rel="noopener noreferrer"
            >
              rh.design trên Dribbble
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        Bỏ qua điều hướng
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Vision />
        <Divisions />
        <Mechanism />
        <Simulator />
        <Testimonial />
        <CaseStudy />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
