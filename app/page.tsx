"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { movies, snapshotDate, uploaderStats, type MovieRecord } from "./data/movies";
import { movieBlurbs, normalizeMovieTitle } from "./data/blurbs";
import { getMovieAccess, type MovieAccess } from "./data/access";

export const dynamic = "force-static";

const PAGE_SIZE = 36;

const uploaderColors: Record<string, string> = {
  哔哩哔哩电影: "#00a9d6",
  Max放映厅: "#e55233",
  穿10号的莱奥: "#ff6b53",
  蓝光影视厅: "#4f75e7",
  D9放映室: "#8a63d2",
  风行女王: "#dc9b2e",
  人人影视字幕: "#2f9d76",
  "4K超清观影室": "#d95678",
  纯愛视界: "#b84d8b",
};

const accessLabels: Record<MovieAccess, string> = {
  free: "免费直看",
  vip: "需大会员",
  unknown: "权限待确认",
};

function normalizedTitle(title: string) {
  return title.replace(/[（(][^）)]*[）)]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16">
      <path d="M3.5 12.5 12 4m-6.5 0H12v6.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20">
      <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="m13 13 4 4" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
    </svg>
  );
}

function MovieCard({ movie, index }: { movie: MovieRecord; index: number }) {
  const color = uploaderColors[movie.uploader] ?? "#777";
  const blurb = movieBlurbs[normalizeMovieTitle(movie.title)];
  const movieAccess = getMovieAccess(movie.bvid);
  return (
    <article className="movie-card" style={{ "--uploader-color": color } as React.CSSProperties}>
      <div className="movie-card__topline">
        <span className="movie-card__number">{String(index + 1).padStart(3, "0")}</span>
        <div className="movie-card__tags">
          <span className={`access-badge access-badge--${movieAccess}`}>{accessLabels[movieAccess]}</span>
          <span className={`quality quality--${movie.quality.toLowerCase()}`}>{movie.quality}</span>
        </div>
      </div>
      <div className="movie-card__body">
        <p className="movie-card__eyebrow">{movie.year ?? "年份未标"}</p>
        <h3>{movie.title}</h3>
        {movie.sourceTitle !== movie.title && (
          <p className="movie-card__source" title={movie.sourceTitle}>{movie.sourceTitle}</p>
        )}
        {blurb && (
          <div className="movie-card__blurb">
            <span>{blurb.kind}</span>
            <p>{blurb.text}</p>
            {blurb.sourceUrl && (
              <a href={blurb.sourceUrl} target="_blank" rel="noreferrer" aria-label={`查看 ${movie.title} 的短句资料来源`}>资料 ↗</a>
            )}
          </div>
        )}
      </div>
      <div className="movie-card__footer">
        <a className="uploader-link" href={movie.uploaderUrl} target="_blank" rel="noreferrer">
          <span className="uploader-dot" />
          {movie.uploader}
        </a>
        <a className="watch-link" href={movie.url} target="_blank" rel="noreferrer" aria-label={`在 B 站观看 ${movie.title}`}>
          去观看 <ArrowIcon />
        </a>
      </div>
    </article>
  );
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [uploader, setUploader] = useState("全部");
  const [accessFilter, setAccessFilter] = useState<"all" | MovieAccess>("all");
  const [sort, setSort] = useState("newest");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());

  const uniqueTitleCount = useMemo(
    () => new Set(movies.map((movie) => normalizedTitle(movie.title))).size,
    [],
  );

  const accessCounts = useMemo(() => movies.reduce((counts, movie) => {
    counts[getMovieAccess(movie.bvid)] += 1;
    return counts;
  }, { free: 0, vip: 0, unknown: 0 }), []);

  const filteredMovies = useMemo(() => {
    const filtered = movies.filter((movie) => {
      const matchesUploader = uploader === "全部" || movie.uploader === uploader;
      const movieAccess = getMovieAccess(movie.bvid);
      const matchesAccess = accessFilter === "all" || movieAccess === accessFilter;
      const blurb = movieBlurbs[normalizeMovieTitle(movie.title)];
      const haystack = `${movie.title} ${movie.sourceTitle} ${blurb?.text ?? ""} ${movie.uploader} ${movie.year ?? ""} ${movie.bvid} ${accessLabels[movieAccess]}`.toLowerCase();
      return matchesUploader && matchesAccess && (!deferredQuery || haystack.includes(deferredQuery));
    });

    return [...filtered].sort((a, b) => {
      if (sort === "title") return a.title.localeCompare(b.title, "zh-CN");
      if (sort === "oldest") return a.date.localeCompare(b.date);
      return b.date.localeCompare(a.date);
    });
  }, [accessFilter, deferredQuery, sort, uploader]);

  const visibleMovies = filteredMovies.slice(0, visibleCount);
  const bilibiliSearchUrl = `https://search.bilibili.com/all?keyword=${encodeURIComponent(query.trim())}`;

  function selectUploader(name: string) {
    setUploader(name);
    setVisibleCount(PAGE_SIZE);
  }

  function selectAccess(value: "all" | MovieAccess) {
    setAccessFilter(value);
    setVisibleCount(PAGE_SIZE);
  }

  function randomMovie() {
    const pool = filteredMovies.length ? filteredMovies : movies;
    const movie = pool[Math.floor(Math.random() * pool.length)];
    window.open(movie.url, "_blank", "noopener,noreferrer");
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="片刻首页">
          <span className="brand-mark">片</span>
          <span>片刻</span>
        </a>
        <div className="header-meta">
          <span>全站检索快照</span>
          <span>{snapshotDate.replaceAll("-", ".")}</span>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="kicker">BILIBILI PUBLIC MOVIE INDEX</p>
          <h1>今晚，<br />看点什么？</h1>
          <p className="hero-intro">
            从 B 站公开投稿中整理出的电影目录。搜片名、筛 UP 主，找到后直接回到原视频观看。
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#library">开始找电影</a>
            <button className="text-button" type="button" onClick={randomMovie}>随便来一部 <span>↗</span></button>
          </div>
        </div>

        <div className="hero-ticket" aria-label="收录统计">
          <div className="ticket-stub">ADMIT ONE</div>
          <div className="ticket-main">
            <div className="ticket-row"><span>公开投稿</span><strong>{movies.length}</strong></div>
            <div className="ticket-row"><span>免费直看</span><strong>{accessCounts.free}</strong></div>
            <div className="ticket-row"><span>需大会员</span><strong>{accessCounts.vip}</strong></div>
            <div className="ticket-row"><span>不同片名 / UP 主</span><strong>{uniqueTitleCount} / {uploaderStats.length}</strong></div>
            <p>仅做索引 · 不存储视频</p>
          </div>
        </div>
      </section>

      <section className="sources" aria-labelledby="sources-title">
        <div className="section-heading">
          <p className="section-index">01 / 来源</p>
          <h2 id="sources-title">本轮发现的电影 UP 主</h2>
        </div>
        <div className="source-strip">
          {uploaderStats.map((item) => (
            <button
              className={`source-card ${uploader === item.name ? "source-card--active" : ""}`}
              key={item.uid}
              onClick={() => selectUploader(item.name)}
              style={{ "--uploader-color": uploaderColors[item.name] } as React.CSSProperties}
              type="button"
            >
              <span className="source-card__count">{item.count}</span>
              <span className="source-card__name">{item.name}</span>
              <span className="source-card__action">只看这个账号 →</span>
            </button>
          ))}
        </div>
      </section>

      <section className="library" id="library" aria-labelledby="library-title">
        <div className="section-heading library-heading">
          <div>
            <p className="section-index">02 / 片库</p>
            <h2 id="library-title">把片名交给搜索框</h2>
          </div>
          <p className="result-count"><strong>{filteredMovies.length}</strong> 条结果</p>
        </div>

        <div className="search-panel">
          <label className="search-box">
            <SearchIcon />
            <span className="sr-only">搜索电影</span>
            <input
              type="search"
              value={query}
              onChange={(event) => { setQuery(event.target.value); setVisibleCount(PAGE_SIZE); }}
            placeholder="搜索片名、短句、年份、UP 主或 BV 号…"
            />
            {query && <button type="button" onClick={() => setQuery("")} aria-label="清空搜索">清除</button>}
          </label>
          <label className="sort-control">
            <span>排序</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="newest">最近投稿</option>
              <option value="oldest">最早投稿</option>
              <option value="title">片名 A–Z</option>
            </select>
          </label>
        </div>

        {query.trim() && (
          <div className="global-search-note">
            <span>片库没有？不要停在这里。</span>
            <a href={bilibiliSearchUrl} target="_blank" rel="noreferrer">去 B 站全站搜索“{query.trim()}” <ArrowIcon /></a>
          </div>
        )}

        <div className="filter-row" aria-label="按 UP 主筛选">
          <button type="button" className={uploader === "全部" ? "active" : ""} onClick={() => selectUploader("全部")}>全部</button>
          {uploaderStats.map((item) => (
            <button type="button" key={item.uid} className={uploader === item.name ? "active" : ""} onClick={() => selectUploader(item.name)}>
              {item.name}<span>{item.count}</span>
            </button>
          ))}
        </div>

        <div className="access-filter" aria-label="按观看权限筛选">
          <span>观看权限</span>
          <button type="button" className={accessFilter === "all" ? "active" : ""} onClick={() => selectAccess("all")}>全部 <b>{movies.length}</b></button>
          <button type="button" className={accessFilter === "free" ? "active free" : "free"} onClick={() => selectAccess("free")}>免费直看 <b>{accessCounts.free}</b></button>
          <button type="button" className={accessFilter === "vip" ? "active vip" : "vip"} onClick={() => selectAccess("vip")}>需大会员 <b>{accessCounts.vip}</b></button>
          {accessCounts.unknown > 0 && (
            <button type="button" className={accessFilter === "unknown" ? "active" : ""} onClick={() => selectAccess("unknown")}>待确认 <b>{accessCounts.unknown}</b></button>
          )}
        </div>

        {visibleMovies.length > 0 ? (
          <>
            <div className="movie-grid">
              {visibleMovies.map((movie, index) => <MovieCard key={movie.url} movie={movie} index={index} />)}
            </div>
            {visibleCount < filteredMovies.length && (
              <button className="load-more" type="button" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
                再看 {Math.min(PAGE_SIZE, filteredMovies.length - visibleCount)} 部
                <span>{visibleCount} / {filteredMovies.length}</span>
              </button>
            )}
          </>
        ) : (
          <div className="empty-state">
            <p>这轮片库里没有搜到“{query.trim()}”。</p>
            <span>可能暂时没有可确认的完整正片，也可能藏在未收录账号里。</span>
            <div className="empty-state__actions">
              <a href={bilibiliSearchUrl} target="_blank" rel="noreferrer">继续在 B 站全站搜索 <ArrowIcon /></a>
              <button type="button" onClick={() => { setQuery(""); selectUploader("全部"); selectAccess("all"); }}>清空条件</button>
            </div>
          </div>
        )}
      </section>

      <section className="method" aria-labelledby="method-title">
        <div className="section-heading">
          <p className="section-index">03 / 说明</p>
          <h2 id="method-title">收录边界</h2>
        </div>
        <div className="method-grid">
          <p><strong>收录</strong>标题可确认、页面当前公开，并且账号以完整电影投稿为主的条目。</p>
          <p><strong>排除</strong>reaction、影视解说、预告/片段、整季剧集，以及片名或上映信息明显低可信的内容。</p>
          <p><strong>短句</strong>综合公开剧情、观后感和投稿说明；“类型”标签表示资料不足时的倾向判断。</p>
          <p><strong>权限</strong>“免费直看”和“需大会员”按当前 B 站视频权限标注，后续可能随平台规则变化。</p>
        </div>
      </section>

      <footer>
        <div className="brand footer-brand"><span className="brand-mark">片</span><span>片刻</span></div>
        <p>一个轻量的 B 站公开电影索引</p>
        <a href="#top">回到顶部 ↑</a>
      </footer>
    </main>
  );
}
