import { ArrowLeft, ArrowUpRight } from 'lucide-react';

import { Link } from '@/core/i18n/navigation';
import { m } from '@/paraglide/messages.js';
import { getLocale } from '@/paraglide/runtime.js';
import { PosterFooter } from '@/components/poster-footer';
import { PosterHeader } from '@/components/poster-header';
import { PrintSize24x36Tools } from '@/components/print-size-24x36-tools';

export function getPrint24Faq(locale = getLocale()) {
  const options = { locale };
  return [
    {
      question: m['print24.faq.1.q']({}, options),
      answer: m['print24.faq.1.a']({}, options),
    },
    {
      question: m['print24.faq.2.q']({}, options),
      answer: m['print24.faq.2.a']({}, options),
    },
    {
      question: m['print24.faq.3.q']({}, options),
      answer: m['print24.faq.3.a']({}, options),
    },
    {
      question: m['print24.faq.4.q']({}, options),
      answer: m['print24.faq.4.a']({}, options),
    },
    {
      question: m['print24.faq.5.q']({}, options),
      answer: m['print24.faq.5.a']({}, options),
    },
  ];
}

export function PrintSize24x36Block() {
  const articles = [
    {
      id: 'what-is-24x36',
      title: m['print24.guide.1.title'](),
      body: m['print24.guide.1.body'](),
    },
    {
      id: 'aspect-ratio',
      title: m['print24.guide.2.title'](),
      body: m['print24.guide.2.body'](),
    },
    {
      id: 'resolution',
      title: m['print24.guide.3.title'](),
      body: m['print24.guide.3.body'](),
    },
    {
      id: 'frames',
      title: m['print24.guide.4.title'](),
      body: m['print24.guide.4.body'](),
    },
    {
      id: 'bleed',
      title: m['print24.guide.5.title'](),
      body: m['print24.guide.5.body'](),
    },
    {
      id: 'exporting',
      title: m['print24.guide.6.title'](),
      body: m['print24.guide.6.body'](),
    },
  ];
  return (
    <div className="ps-page p24-page">
      <PosterHeader />
      <main className="p24-main">
        <nav
          className="p24-breadcrumb"
          aria-label={m['print24.breadcrumb_label']()}
        >
          <Link href="/size-guide">
            <ArrowLeft size={13} aria-hidden="true" />
            {m['print24.browse']()}
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{m['print24.breadcrumb']()}</span>
        </nav>
        <section className="p24-hero" aria-labelledby="print24-title">
          <div className="p24-hero-copy">
            <p className="ps-eyebrow">{m['print24.kicker']()}</p>
            <h1 id="print24-title">{m['print24.title']()}</h1>
            <p className="p24-hero-description">{m['print24.description']()}</p>
            <dl className="p24-quick-facts">
              <div>
                <dt>{m['print24.metric']()}</dt>
                <dd>
                  60.96 × 91.44 <small>cm</small>
                </dd>
              </div>
              <div>
                <dt>{m['print24.ratio']()}</dt>
                <dd>
                  2:3 <small>{m['print24.portrait']()}</small>
                </dd>
              </div>
            </dl>
            <div className="p24-hero-actions">
              <a href="#print-checker" className="ps-primary-button">
                {m['print24.check_image']()}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <Link href="/#poster-generator" className="ps-text-link">
                {m['print24.create_art']()}
              </Link>
            </div>
          </div>
          <figure className="p24-hero-visual">
            <div className="p24-measured-print">
              <div className="p24-width-label">
                <span>24 in / 60.96 cm</span>
              </div>
              <div className="p24-height-label">
                <span>36 in / 91.44 cm</span>
              </div>
              <div className="p24-hero-print">
                <img
                  src="/imgs/poster-examples/art.webp"
                  alt={m['print24.hero_alt']()}
                  width={640}
                  height={960}
                  fetchPriority="high"
                />
              </div>
            </div>
            <figcaption>{m['print24.hero_caption']()}</figcaption>
          </figure>
        </section>

        <div className="p24-fact-strip">
          <span>
            <strong>609.6 × 914.4</strong> mm
          </span>
          <span>
            <strong>2 × 3</strong> ft
          </span>
          <span>
            <strong>6</strong> {m['print24.square_feet']()}
          </span>
          <span>
            <strong>7200 × 10800</strong> px / 300 PPI
          </span>
        </div>

        <PrintSize24x36Tools
          copy={{
            title: m['print24.tool.title'](),
            description: m['print24.tool.description'](),
            imageWidth: m['print24.tool.width'](),
            imageHeight: m['print24.tool.height'](),
            upload: m['print24.tool.upload'](),
            uploadNote: m['print24.tool.upload_note'](),
            uploadError: m['print24.tool.upload_error'](),
            remove: m['print24.tool.remove'](),
            orientation: m['print24.tool.orientation'](),
            portrait: m['print24.tool.portrait'](),
            landscape: m['print24.tool.landscape'](),
            resolution: m['print24.tool.resolution'](),
            bleed: m['print24.tool.bleed'](),
            noBleed: m['print24.tool.no_bleed'](),
            perEdge: m['print24.tool.per_edge'](),
            document: m['print24.tool.document'](),
            pixels: m['print24.tool.pixels'](),
            trim: m['print24.tool.trim'](),
            effective: m['print24.tool.effective'](),
            meets: m['print24.tool.meets'](),
            below: m['print24.tool.below'](),
            invalid: m['print24.tool.invalid'](),
            crop: (percent) => m['print24.tool.crop']({ percent }),
            estimateNote: m['print24.tool.estimate_note'](),
            download: m['print24.tool.download'](),
            guideNote: m['print24.tool.guide_note'](),
            preview: m['print24.tool.preview'](),
            example: m['print24.tool.example'](),
            exampleAlt: m['print24.hero_alt'](),
            uploadAlt: m['print24.tool.upload_alt'](),
            targetNote: m['print24.tool.target_note'](),
            downloadError: m['print24.tool.download_error'](),
          }}
        />

        <section
          className="p24-comparison"
          id="compare-sizes"
          aria-labelledby="print24-compare-title"
        >
          <div className="p24-section-heading">
            <h2 id="print24-compare-title">{m['print24.compare.title']()}</h2>
            <p>{m['print24.compare.description']()}</p>
          </div>
          <div
            className="p24-comparison-stage"
            role="img"
            aria-label={m['print24.compare.alt']()}
          >
            <div className="p24-size-example">
              <div className="p24-size-sheet p24-size-18">
                <span>18 × 24</span>
              </div>
              <strong>18 × 24 in</strong>
              <p>45.72 × 60.96 cm</p>
            </div>
            <div className="p24-size-example">
              <div className="p24-size-sheet p24-size-a1">
                <span>A1</span>
              </div>
              <strong>23.39 × 33.11 in</strong>
              <p>59.4 × 84.1 cm</p>
            </div>
            <div className="p24-size-example">
              <div className="p24-size-sheet p24-size-24">
                <span>24 × 36</span>
              </div>
              <strong>24 × 36 in</strong>
              <p>60.96 × 91.44 cm</p>
            </div>
          </div>
          <p className="p24-comparison-note">{m['print24.compare.note']()}</p>
        </section>

        <section
          className="p24-resolution-section"
          aria-labelledby="print24-resolution-title"
        >
          <div className="p24-section-heading">
            <h2 id="print24-resolution-title">
              {m['print24.resolution.title']()}
            </h2>
            <p>{m['print24.resolution.description']()}</p>
          </div>
          <div className="p24-table-wrap">
            <table className="p24-table">
              <caption className="sr-only">
                {m['print24.resolution.title']()}
              </caption>
              <thead>
                <tr>
                  <th scope="col">{m['print24.resolution.ppi']()}</th>
                  <th scope="col">{m['print24.resolution.pixels']()}</th>
                  <th scope="col">{m['print24.resolution.use']()}</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    ppi: 150,
                    width: 3600,
                    height: 5400,
                    use: m['print24.resolution.150'](),
                  },
                  {
                    ppi: 200,
                    width: 4800,
                    height: 7200,
                    use: m['print24.resolution.200'](),
                  },
                  {
                    ppi: 300,
                    width: 7200,
                    height: 10800,
                    use: m['print24.resolution.300'](),
                  },
                ].map((row) => (
                  <tr key={row.ppi}>
                    <th scope="row">{row.ppi} PPI</th>
                    <td>
                      {row.width} × {row.height} px
                    </td>
                    <td>{row.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="p24-article-layout">
          <aside className="p24-contents">
            <h2>{m['print24.contents']()}</h2>
            <nav aria-label={m['print24.contents']()}>
              {articles.map((article) => (
                <a key={article.id} href={`#${article.id}`}>
                  {article.title}
                </a>
              ))}
              <a href="#print24-faq">{m['print24.faq.title']()}</a>
            </nav>
            <div className="p24-print-reminder">
              <strong>24 × 36</strong>
              <p>{m['print24.reminder']()}</p>
            </div>
          </aside>
          <article
            className="p24-guide"
            aria-label={m['print24.guide_label']()}
          >
            {articles.map((article) => (
              <section id={article.id} key={article.id}>
                <h2>{article.title}</h2>
                <p>{article.body}</p>
              </section>
            ))}
            <section className="p24-checklist">
              <h2>{m['print24.checklist.title']()}</h2>
              <ul>
                <li>{m['print24.checklist.1']()}</li>
                <li>{m['print24.checklist.2']()}</li>
                <li>{m['print24.checklist.3']()}</li>
                <li>{m['print24.checklist.4']()}</li>
              </ul>
            </section>
            <section id="print24-faq" className="p24-faq">
              <h2>{m['print24.faq.title']()}</h2>
              {getPrint24Faq().map((item) => (
                <details key={item.question}>
                  <summary>
                    {item.question}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </section>
            <section className="p24-sources">
              <h2>{m['print24.sources.title']()}</h2>
              <a
                href="https://helpx.adobe.com/photoshop/desktop/crop-resize-transform/resize-adjust-resolution/resolution-specs-for-printing-images.html"
                target="_blank"
                rel="noopener noreferrer"
              >
                {m['print24.sources.adobe']()}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href="https://www.vistaprint.com/hub/poster-printing-preparation-guide"
                target="_blank"
                rel="noopener noreferrer"
              >
                {m['print24.sources.vista']()}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href="https://www.westga.edu/assets/print-services/print-store/24x36Poster.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                {m['print24.sources.uwg']()}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </section>
            <div className="p24-related">
              <Link href="/size-guide">
                {m['print24.related.sizes']()}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/poster-sizes/18x24">
                {m['print24.related.smaller']()}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </main>
      <PosterFooter />
    </div>
  );
}
